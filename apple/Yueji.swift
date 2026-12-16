import SwiftUI
import WebKit

@main
struct Yueji: App {
    var body: some Scene {
        WindowGroup {
            ReaderView()
                .background(Color(red: 0.047, green: 0.067, blue: 0.063).ignoresSafeArea())
                .preferredColorScheme(.dark)
        }
    }
}

struct ReaderView: UIViewControllerRepresentable {
    func makeUIViewController(context: Context) -> ReaderController { ReaderController() }
    func updateUIViewController(_ controller: ReaderController, context: Context) {}
}

final class ReaderController: UIViewController, WKUIDelegate, WKNavigationDelegate {
    private final class ExportHandler: NSObject, WKScriptMessageHandler {
        weak var owner: ReaderController?
        func userContentController(_ userContentController: WKUserContentController,
                                   didReceive message: WKScriptMessage) {
            guard message.frameInfo.isMainFrame, message.frameInfo.request.url?.isFileURL == true,
                  let markdown = message.body as? String else { return }
            owner?.share(markdown)
        }
    }

    private var page: WKWebView!
    private var entry: URL? {
        #if SWIFT_PACKAGE
        return Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "www")
        #else
        return Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "www")
        #endif
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        let config = WKWebViewConfiguration()
        let handler = ExportHandler()
        handler.owner = self
        config.userContentController.add(handler, name: "saveMarkdown")
        page = WKWebView(frame: .zero, configuration: config)
        page.uiDelegate = self
        page.navigationDelegate = self
        page.scrollView.contentInsetAdjustmentBehavior = .never
        page.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(page)
        let safe = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            page.topAnchor.constraint(equalTo: safe.topAnchor),
            page.bottomAnchor.constraint(equalTo: safe.bottomAnchor),
            page.leadingAnchor.constraint(equalTo: safe.leadingAnchor),
            page.trailingAnchor.constraint(equalTo: safe.trailingAnchor)
        ])
        guard let file = entry else {
            page.loadHTMLString("<p>未找到离线内容，请检查工程中的 www 文件夹。</p>", baseURL: nil)
            return
        }
        page.loadFileURL(file, allowingReadAccessTo: file.deletingLastPathComponent())
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = action.request.url else { decisionHandler(.cancel); return }
        if url.isFileURL && url.path == entry?.path {
            decisionHandler(.allow)
            return
        }
        decisionHandler(.cancel)
        if url.scheme == "https" && action.navigationType == .linkActivated {
            UIApplication.shared.open(url)
        }
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        let panel = UIAlertController(title: "悦己", message: message, preferredStyle: .alert)
        panel.addAction(UIAlertAction(title: "取消", style: .cancel) { _ in completionHandler(false) })
        panel.addAction(UIAlertAction(title: "删除", style: .destructive) { _ in completionHandler(true) })
        present(panel, animated: true)
    }

    private func share(_ text: String) {
        let dir = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString)
        let file = dir.appendingPathComponent("思维机器精读.md")
        do {
            try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
            try text.write(to: file, atomically: true, encoding: .utf8)
            let sheet = UIActivityViewController(activityItems: [file], applicationActivities: nil)
            if let popover = sheet.popoverPresentationController {
                popover.sourceView = view
                popover.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
                popover.permittedArrowDirections = []
            }
            sheet.completionWithItemsHandler = { _, _, _, _ in
                try? FileManager.default.removeItem(at: dir)
            }
            present(sheet, animated: true)
        } catch {
            try? FileManager.default.removeItem(at: dir)
            let alert = UIAlertController(title: "无法导出笔记", message: error.localizedDescription, preferredStyle: .alert)
            alert.addAction(UIAlertAction(title: "好", style: .default))
            present(alert, animated: true)
        }
    }
}
