# 📧 Email Quick Reply Assistant

A Chrome extension that helps you reply to emails faster with customizable templates, floating ball, and sidebar panel.

[中文文档](README.md) | English

## ✨ Features

### v3.2 Latest Features 🆕

- 🎯 **Floating Ball** - Draggable floating ball in the bottom right corner for quick access
- 📱 **Sidebar Panel** - Click the floating ball to expand a sidebar with all templates
- 👁️ **Content Preview** - Preview template content in the sidebar
- ⚡ **Three Usage Modes** - Popup management, sidebar browsing

### Core Features

- 📁 **Category Management** - Create multiple categories to organize your templates
- 📝 **Custom Names** - Set recognizable names for each template
- 🎯 **Unlimited Templates** - Support any number of categories and templates
- ⚡ **Quick Insert** - One-click insertion into email editor
- 📱 **Multi-Email Support** - Gmail, Outlook, Yahoo Mail, etc.
- 💾 **Cloud Sync** - Data automatically syncs to Chrome account

### v3.0 Features

- 🎨 **Top Tab Bar** - Categories displayed as tabs at the top
- 👆 **Single Click Copy** - Click template card to copy content
- 👆👆 **Double Click Expand** - Double-click to view full content
- 🖱️ **Drag to Sort** - Adjust template order by dragging
- 📋 **Right-Click Menu** - Quick edit or delete
- 💫 **Smooth Animations** - Modern interaction animations

## 🚀 Installation

### Method 1: Load from Source

1. Download or clone this repository
2. Open Chrome browser
3. Navigate to `chrome://extensions/`
4. Enable "Developer mode" (top right corner)
5. Click "Load unpacked"
6. Select the plugin folder
7. Done! 🎉

### Method 2: Generate Icons First

If icons are missing:

1. Open `generate_icons.html` in your browser
2. Download all three icon files (icon16.png, icon48.png, icon128.png)
3. Place them in the `icons` folder
4. Follow Method 1 steps

## 📖 Usage

### Manage Templates (Popup)

1. Click the extension icon in the browser toolbar
2. Click "+ Add Category" at the top
3. Enter category name and save
4. Click the category tab
5. Click "+ Add Template" floating button
6. Enter template name and content, save

### Use Templates (Floating Ball + Sidebar)

1. Find the floating ball 📧 in the bottom right corner of any webpage
2. Click the floating ball
3. Sidebar slides out from the right
4. Switch categories at the top
5. Browse template list (with content preview)
6. Click template card to insert into email editor

## 🎯 Supported Email Services

- ✅ Gmail (mail.google.com)
- ✅ Outlook (outlook.live.com, outlook.office.com)
- ✅ Yahoo Mail (mail.yahoo.com)

## 📁 Project Structure

```
email-quick-reply/
├── manifest.json          # Extension configuration
├── popup.html            # Popup interface
├── popup.css             # Popup styles
├── popup.js              # Template management logic
├── content.js            # Content script
├── content.css           # Injected styles
├── generate_icons.html   # Icon generator
├── icons/                # Icon folder
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md            # Documentation
```

## 🛠️ Technical Stack

- **Manifest Version**: 3 (latest)
- **Permissions**: 
  - `storage`: Save template settings
  - `activeTab`: Access current tab
- **Compatibility**: Chrome 88+

## 💡 Tips

### Category Organization

- By scenario: Customer service, business email, daily communication
- By language: Chinese, English, Japanese
- By priority: Urgent, important, regular

### Template Naming

- Use clear names: "Polite Reply", "Need Time", "Received"
- Add scenario keywords: "Complaint-Apology", "Meeting-Confirm"
- Use emoji: "✅ Confirm", "⏰ Later Reply"

## 📝 Version History

### v3.2.0 (2026-01-06) ⭐ Latest
- 🎯 Floating ball for quick access
- 📱 Sidebar panel with all templates
- 👁️ Template content preview
- ⚡ Unified usage mode

### v3.1.0 (2026-01-06)
- 🎯 Added floating ball and sidebar
- 📱 Always accessible interface
- 💫 Beautiful animations

### v3.0.0 (2026-01-06)
- 🎨 New UI design with top tabs
- 👆 Single click copy
- 👆👆 Double click expand
- 🖱️ Drag to sort
- 📋 Right-click menu

### v2.0.0 (2026-01-06)
- 📁 Category management
- ✏️ Custom template names
- ♾️ Unlimited templates

### v1.0.0 (2026-01-06)
- ✨ Initial release
- 🎯 3 fixed reply templates

## 🤝 Contributing

Issues and Pull Requests are welcome!

1. Fork this repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

Thanks to all users for their feedback and suggestions!

## 📮 Contact

If you have any questions or suggestions, please create an issue.

---

**Enjoy fast email replies!** 🚀

