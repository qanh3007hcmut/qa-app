Next.js + Electron "Desktop Widget" Setup GuideThis guide wraps your existing Next.js app into a Windows desktop widget that sits on the wallpaper layer (behind open windows, similar to Rainmeter).1. PrerequisitesYou need Windows Build Tools because we are compiling C++ bindings (ffi-napi) to talk to the Windows API.Open PowerShell as Administrator and run:npm install --global --production windows-build-tools
(Note: If you are on Node 18+, simpler tools like standard python installation might suffice, but ffi-napi is sensitive to node versions. If ffi-napi fails, consider using electron-attach-to-desktop which wraps this logic pre-compiled).2. Project StructureYour project should look like this:/my-app
  /main
    main.js        <-- The file generated above
  /pages           <-- Your Next.js pages
  package.json
  next.config.js
3. Install DependenciesIn your Next.js project root, install Electron and the native bindings:npm install --save-dev electron
npm install ffi-napi ref-napi
4. Configure Next.js (next.config.js)Since Electron loads files from the local filesystem, we need a static export. Update your config:/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Required for Static Export
  images: {
    unoptimized: true, // Required because Next.js Image Optimization doesn't work in static export
  },
  // Ensure relative paths for assets
  assetPrefix: './', 
};

module.exports = nextConfig;
5. Update package.jsonAdd a main entry point and update scripts to run Electron.{
  "main": "main/main.js",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "electron:dev": "concurrently \"next dev\" \"wait-on http://localhost:3000 && electron .\"",
    "electron:build": "next build && electron ."
  }
}
(You may need to npm install --save-dev concurrently wait-on for the electron:dev script)6. Run ItDevelopment (Hot Reloading):Note: In dev mode, the app loads localhost:3000. It might sit on top of windows briefly before the Z-order script kicks in, or if the ffi bindings fail.npm run electron:dev
Production (Static Widget):This compiles your Next.js app to HTML/CSS/JS files in the out folder and loads them into Electron.npm run electron:build
Troubleshooting Z-Order (ffi-napi)If you see errors related to module not found regarding ffi-napi or dll:Delete node_modules and package-lock.json.Ensure you are using a Node version compatible with ffi-napi (Node 16/18 are usually stable; Node 20+ sometimes has ABI issues).If ffi-napi is too troublesome, run: npm install electron-attach-to-desktop.Replace the custom attachToDesktop function in main.js with:const { attachToDesktop } = require('electron-attach-to-desktop');
// ... inside createWidget
attachToDesktop(mainWindow);
