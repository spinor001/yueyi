package site.thinkingmachine.reader;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;
import android.widget.*;
import java.io.*;
import java.nio.charset.StandardCharsets;

public final class Reader extends Activity {
    static final String HOST = "appassets.androidplatform.net";
    private WebView page;
    private String document;
    private boolean local(Uri u) {
        return "https".equals(u.getScheme()) && HOST.equals(u.getHost());
    }
    public final class Export {
        @JavascriptInterface public void exportNotes(String data) {
            runOnUiThread(() -> {
                document=data;
                Intent save=new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("text/markdown").putExtra(Intent.EXTRA_TITLE,"思维机器精读.md");
                try {startActivityForResult(save,1);}
                catch (Exception e){Toast.makeText(Reader.this,"无法打开文件选择器",Toast.LENGTH_LONG).show();}
            });
        }
    }
    @Override public void onActivityResult(int request,int result,Intent intent) {
        super.onActivityResult(request,result,intent);
        if(request!=1||result!=RESULT_OK||intent==null||document==null)return;
        try(OutputStream out=getContentResolver().openOutputStream(intent.getData())) {
            out.write(document.getBytes(StandardCharsets.UTF_8));
            Toast.makeText(this,"已保存笔记",Toast.LENGTH_SHORT).show();
        } catch(Exception e){Toast.makeText(this,"保存失败，请重试",Toast.LENGTH_LONG).show();}
        document=null;
    }
    @Override protected void onCreate(Bundle state){
        super.onCreate(state);
        FrameLayout frame=new FrameLayout(this);
        frame.setBackgroundColor(Color.rgb(12,17,16));
        frame.setOnApplyWindowInsetsListener((v,insets)->{
            v.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),
                insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());
            return insets.consumeSystemWindowInsets();
        });
        page=new WebView(this);
        frame.addView(page);
        setContentView(frame);
        WebSettings s=page.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowContentAccess(false);
        s.setAllowFileAccess(false);
        page.setWebChromeClient(new WebChromeClient());
        page.addJavascriptInterface(new Export(),"ReaderAndroid");
        page.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest request){
                Uri u=request.getUrl();
                if(local(u))return false;
                if("https".equals(u.getScheme())&&request.isForMainFrame()){
                    try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(Exception ignored){}
                }
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest req){
                Uri u=req.getUrl();
                String path=u.getPath();
                if(local(u)&&path!=null&&path.matches("/[a-zA-Z0-9_-]+[.](html|js|css|png|jpg|webmanifest)")){
                    String mime=path.endsWith(".js")?"application/javascript":path.endsWith(".css")?"text/css":
                        path.endsWith(".png")?"image/png":path.endsWith(".jpg")?"image/jpeg":
                        path.endsWith(".html")?"text/html":"application/manifest+json";
                    try{return new WebResourceResponse(mime,"UTF-8",getAssets().open(path.substring(1)));}
                    catch(IOException ignored){}
                }
                return new WebResourceResponse("text/plain","UTF-8",new ByteArrayInputStream(new byte[0]));
            }
        });
        page.loadUrl("https://"+HOST+"/index.html");
    }
    @Override public void onBackPressed(){
        page.evaluateJavascript("(()=>{let d=document.querySelector('dialog[open]');if(!d)return false;d.close();return true})()",closed->{
            if(!"true".equals(closed)){if(page.canGoBack())page.goBack();else finish();}
        });
    }
}
