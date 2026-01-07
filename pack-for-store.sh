#!/bin/bash

# 创建 Chrome Web Store 发布包
# 自动打包所有必需文件，排除不需要的文件

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔══════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║     📦 Chrome Web Store 打包工具                    ║${NC}"
echo -e "${BLUE}║              v3.2.0 - 2026-01-06                    ║${NC}"
echo -e "${BLUE}╚══════════════════════════════════════════════════════╝${NC}"
echo ""

# 设置版本号（从 manifest.json 读取）
VERSION=$(grep '"version"' manifest.json | sed 's/.*"version": "\(.*\)".*/\1/')

echo -e "${GREEN}📋 项目信息${NC}"
echo "  名称: 邮件快速回复助手"
echo "  版本: v$VERSION"
echo ""

# 输出文件名
OUTPUT_FILE="email-quick-reply-v${VERSION}.zip"

echo -e "${YELLOW}🗑️  清理旧文件...${NC}"
rm -f email-quick-reply*.zip
echo "  ✅ 清理完成"
echo ""

echo -e "${YELLOW}📦 开始打包...${NC}"
echo ""

# 创建 zip 文件
zip -r "$OUTPUT_FILE" \
  manifest.json \
  popup.html \
  popup.css \
  popup.js \
  content.js \
  content.css \
  icons/icon16.png \
  icons/icon48.png \
  icons/icon128.png \
  -x "*.git*" \
     "*.DS_Store" \
     "*node_modules*" \
     "*.md" \
     "*.sh" \
     "*.svg" \
     "*LICENSE*" \
     "*QUICK_START*" \
     "*GitHub*" \
     "*.txt" \
     "*generate_icons.html" \
     "publish.sh" \
     > /dev/null 2>&1

if [ $? -eq 0 ]; then
    FILE_SIZE=$(ls -lh "$OUTPUT_FILE" | awk '{print $5}')
    echo -e "${GREEN}✅ 打包成功！${NC}"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo -e "${GREEN}📦 打包信息${NC}"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "  文件名: $OUTPUT_FILE"
    echo "  大小: $FILE_SIZE"
    echo "  位置: $(pwd)/$OUTPUT_FILE"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    
    echo -e "${BLUE}📋 包含的文件：${NC}"
    unzip -l "$OUTPUT_FILE" | grep -v "Archive:" | grep -v "Length" | grep -v "\-\-\-" | tail -n +2 | head -n -2
    echo ""
    
    echo -e "${GREEN}🎯 下一步操作：${NC}"
    echo "  1. 访问 Chrome Web Store 开发者控制台"
    echo "     https://chrome.google.com/webstore/devconsole/"
    echo ""
    echo "  2. 点击 '新建项'"
    echo ""
    echo "  3. 上传文件: $OUTPUT_FILE"
    echo ""
    echo "  4. 填写商店列表信息"
    echo ""
    echo "  5. 提交审核"
    echo ""
    echo -e "${YELLOW}📚 详细发布指南请查看：${NC}"
    echo "  Chrome-Web-Store发布指南.md"
    echo ""
else
    echo -e "${RED}❌ 打包失败！${NC}"
    echo "请检查文件是否完整"
    exit 1
fi

