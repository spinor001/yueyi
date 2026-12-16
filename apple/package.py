"""Run with Python 3 to package the two Apple source distributions."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

base = Path(__file__).resolve().parent
root = base.parent
web = sorted(p for p in (root / 'www').rglob('*') if p.is_file())
common = [base / 'Yueji.swift', *sorted((base / 'Assets.xcassets').rglob('*.png')),
          *sorted((base / 'Assets.xcassets').rglob('*.json'))]
with ZipFile(root / 'Yueji-iPad.swiftpm.zip', 'w', ZIP_DEFLATED) as z:
    prefix = 'Yueji.swiftpm/'
    z.write(base / 'Package.swift.in', prefix + 'Package.swift')
    for p in web + common:
        z.write(p, prefix + str(p.relative_to(root if p in web else base)))
with ZipFile(root / 'Yueji-iPhone-iPad-Xcode.zip', 'w', ZIP_DEFLATED) as z:
    for p in web + common + [base / 'Yueji.xcconfig', base / 'Yueji.xcodeproj/project.pbxproj', base / 'README.md']:
        z.write(p, 'Yueji/' + str(p.relative_to(root)))
