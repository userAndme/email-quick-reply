// 邮件回复快速助手 - Content Script v3.1

// 存储数据
let appData = {
  categories: []
};

// 侧边栏状态
let sidebarVisible = false;
let sidebarElement = null;
let floatingBallElement = null;

// 加载数据
function loadTemplateData() {
  chrome.storage.sync.get(['emailTemplateData'], function(result) {
    if (result.emailTemplateData) {
      appData = result.emailTemplateData;
    }
    console.log('邮件回复助手：数据已加载', appData);
    
    // 如果侧边栏已创建，更新内容
    if (sidebarElement) {
      updateSidebarContent();
    }
  });
}

// 监听存储变化
chrome.storage.onChanged.addListener(function(changes, namespace) {
  if (namespace === 'sync' && changes.emailTemplateData) {
    appData = changes.emailTemplateData.newValue || { categories: [] };
    console.log('邮件回复助手：数据已更新');
    
    // 更新侧边栏内容
    if (sidebarElement) {
      updateSidebarContent();
    }
  }
});

// 创建悬浮球
function createFloatingBall() {
  if (floatingBallElement) return; // 防止重复创建
  
  const ball = document.createElement('div');
  ball.className = 'email-helper-floating-ball';
  ball.innerHTML = '📧';
  ball.title = '邮件快速回复助手';
  
  // 点击悬浮球切换侧边栏
  ball.addEventListener('click', function(e) {
    e.stopPropagation();
    toggleSidebar();
  });
  
  // 拖拽功能
  let isDragging = false;
  let startX, startY, startTop, startRight;
  
  ball.addEventListener('mousedown', function(e) {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    const rect = ball.getBoundingClientRect();
    startTop = rect.top;
    startRight = window.innerWidth - rect.right;
    ball.style.cursor = 'grabbing';
    e.preventDefault();
  });
  
  document.addEventListener('mousemove', function(e) {
    if (!isDragging) return;
    
    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;
    
    const newTop = startTop + deltaY;
    const newRight = startRight - deltaX;
    
    // 限制在窗口范围内
    const maxTop = window.innerHeight - 60;
    const maxRight = window.innerWidth - 60;
    
    ball.style.top = Math.max(20, Math.min(newTop, maxTop)) + 'px';
    ball.style.right = Math.max(20, Math.min(newRight, maxRight)) + 'px';
  });
  
  document.addEventListener('mouseup', function() {
    if (isDragging) {
      isDragging = false;
      ball.style.cursor = 'grab';
    }
  });
  
  document.body.appendChild(ball);
  floatingBallElement = ball;
  
  console.log('邮件回复助手：悬浮球已创建');
}

// 创建侧边栏
function createSidebar() {
  if (sidebarElement) return; // 防止重复创建
  
  const sidebar = document.createElement('div');
  sidebar.className = 'email-helper-sidebar';
  sidebar.innerHTML = `
    <div class="sidebar-header">
      <h3>📧 邮件回复助手</h3>
      <button class="sidebar-close-btn" title="关闭">✕</button>
    </div>
    <div class="sidebar-tabs" id="sidebarTabs"></div>
    <div class="sidebar-content" id="sidebarContent">
      <div class="sidebar-empty">
        <div class="sidebar-empty-icon">📝</div>
        <div class="sidebar-empty-text">请在插件中添加模板</div>
      </div>
    </div>
  `;
  
  document.body.appendChild(sidebar);
  sidebarElement = sidebar;
  
  // 关闭按钮
  sidebar.querySelector('.sidebar-close-btn').addEventListener('click', function() {
    closeSidebar();
  });
  
  // 更新侧边栏内容
  updateSidebarContent();
  
  console.log('邮件回复助手：侧边栏已创建');
}

// 更新侧边栏内容
function updateSidebarContent() {
  if (!sidebarElement) return;
  
  const tabsContainer = sidebarElement.querySelector('#sidebarTabs');
  const contentContainer = sidebarElement.querySelector('#sidebarContent');
  
  if (!appData.categories || appData.categories.length === 0) {
    tabsContainer.innerHTML = '';
    contentContainer.innerHTML = `
      <div class="sidebar-empty">
        <div class="sidebar-empty-icon">📝</div>
        <div class="sidebar-empty-text">暂无模板<br>请点击浏览器工具栏的插件图标添加</div>
      </div>
    `;
    return;
  }
  
  // 渲染分类标签
  tabsContainer.innerHTML = '';
  appData.categories.forEach((category, index) => {
    const tab = document.createElement('div');
    tab.className = 'sidebar-tab';
    if (index === 0) tab.classList.add('active');
    tab.textContent = category.name;
    tab.dataset.categoryId = category.id;
    
    tab.addEventListener('click', function() {
      // 切换激活状态
      tabsContainer.querySelectorAll('.sidebar-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // 显示对应分类的模板
      renderSidebarTemplates(category);
    });
    
    tabsContainer.appendChild(tab);
  });
  
  // 默认显示第一个分类的模板
  if (appData.categories.length > 0) {
    renderSidebarTemplates(appData.categories[0]);
  }
}

// 渲染侧边栏模板列表
function renderSidebarTemplates(category) {
  if (!sidebarElement) return;
  
  const contentContainer = sidebarElement.querySelector('#sidebarContent');
  
  if (!category.templates || category.templates.length === 0) {
    contentContainer.innerHTML = `
      <div class="sidebar-empty">
        <div class="sidebar-empty-icon">📝</div>
        <div class="sidebar-empty-text">该分类暂无模板</div>
      </div>
    `;
    return;
  }
  
  contentContainer.innerHTML = '';
  
  category.templates.forEach(template => {
    const item = document.createElement('div');
    item.className = 'sidebar-template-item';
    item.innerHTML = `
      <div class="sidebar-template-name">${escapeHtml(template.name)}</div>
      <div class="sidebar-template-preview">${escapeHtml(getPreview(template.content))}</div>
    `;
    
    // 点击插入模板
    item.addEventListener('click', function() {
      insertTemplateToEditor(template.content, template.name);
    });
    
    contentContainer.appendChild(item);
  });
}

// 获取内容预览
function getPreview(content, maxLength = 50) {
  if (!content) return '';
  const singleLine = content.replace(/\n/g, ' ');
  return singleLine.length > maxLength ? singleLine.substring(0, maxLength) + '...' : singleLine;
}

// 切换侧边栏显示
function toggleSidebar() {
  if (sidebarVisible) {
    closeSidebar();
  } else {
    openSidebar();
  }
}

// 打开侧边栏
function openSidebar() {
  if (!sidebarElement) {
    createSidebar();
  }
  
  sidebarElement.classList.add('visible');
  sidebarVisible = true;
  
  // 悬浮球隐藏
  if (floatingBallElement) {
    floatingBallElement.style.opacity = '0.3';
  }
}

// 关闭侧边栏
function closeSidebar() {
  if (sidebarElement) {
    sidebarElement.classList.remove('visible');
  }
  sidebarVisible = false;
  
  // 悬浮球显示
  if (floatingBallElement) {
    floatingBallElement.style.opacity = '1';
  }
}

// 插入模板到编辑器
function insertTemplateToEditor(content, templateName) {
  if (!content) {
    showNotification('模板内容为空', 'warning');
    return;
  }
  
  // 尝试多种方式找到邮件编辑器
  let editor = null;
  
  // Gmail
  const gmailEditor = document.querySelector('div[role="textbox"][aria-label*="邮件正文"]') ||
                      document.querySelector('div[role="textbox"][aria-label*="Message Body"]') ||
                      document.querySelector('div[role="textbox"][g_editable="true"]') ||
                      document.querySelector('div[contenteditable="true"][aria-label]');
  
  // Outlook
  const outlookEditor = document.querySelector('div[role="textbox"][aria-label*="邮件正文"]') ||
                        document.querySelector('div[aria-label*="Message body"]') ||
                        document.querySelector('div[contenteditable="true"][role="textbox"]');
  
  // 通用查找
  const genericEditor = document.querySelector('div[contenteditable="true"]');
  
  editor = gmailEditor || outlookEditor || genericEditor;
  
  if (editor) {
    // 插入内容
    editor.focus();
    
    // 如果编辑器已有内容，添加换行
    if (editor.innerText.trim()) {
      editor.innerHTML += '<br><br>';
    }
    
    // 插入模板内容（保留换行）
    const formattedContent = content.replace(/\n/g, '<br>');
    editor.innerHTML += formattedContent;
    
    // 将光标移到末尾
    const range = document.createRange();
    const sel = window.getSelection();
    range.selectNodeContents(editor);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
    
    // 触发input事件以确保网站识别内容变化
    editor.dispatchEvent(new Event('input', { bubbles: true }));
    editor.dispatchEvent(new Event('change', { bubbles: true }));
    editor.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true }));
    editor.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));
    
    showNotification(`✅ 已插入：${templateName}`, 'success');
  } else {
    showNotification('❌ 未找到邮件编辑器', 'error');
  }
}

// 创建模板按钮容器（已禁用 - v3.2）
// 此函数已禁用，不再创建邮件编辑器下方的工具栏
function createTemplateButtons() {
  // 返回null，不创建任何工具栏
  return null;
  
  // 以下代码已禁用
  /*
  const buttonContainer = document.createElement('div');
  buttonContainer.className = 'email-template-buttons';
  
  // 创建头部
  const header = document.createElement('div');
  header.className = 'template-buttons-header';
  header.innerHTML = `
    <span>⚡ 快速回复</span>
    <button class="toggle-btn" title="展开/收起">▼</button>
  `;
  buttonContainer.appendChild(header);
  
  // 创建内容区域
  const content = document.createElement('div');
  content.className = 'template-buttons-content';
  
  // 检查是否有数据
  if (!appData.categories || appData.categories.length === 0) {
    content.innerHTML = `
      <div class="empty-tip">
        📝 暂无模板，请在插件中添加
      </div>
    `;
  } else {
    // 按分类显示模板
    appData.categories.forEach(category => {
      if (category.templates && category.templates.length > 0) {
        // 分类标题
        const categoryHeader = document.createElement('div');
        categoryHeader.className = 'category-header-inline';
        categoryHeader.innerHTML = `<span>📁 ${escapeHtml(category.name)}</span>`;
        content.appendChild(categoryHeader);
        
        // 分类下的模板按钮
        const categoryButtons = document.createElement('div');
        categoryButtons.className = 'category-buttons';
        
        category.templates.forEach(template => {
          const btn = document.createElement('button');
          btn.className = 'template-btn';
          btn.setAttribute('data-category-id', category.id);
          btn.setAttribute('data-template-id', template.id);
          btn.innerHTML = `
            <span class="btn-icon">📧</span>
            <span class="btn-text">${escapeHtml(template.name)}</span>
          `;
          
          btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            insertTemplateToEditor(template.content, template.name);
          });
          
          categoryButtons.appendChild(btn);
        });
        
        content.appendChild(categoryButtons);
      }
    });
  }
  
  buttonContainer.appendChild(content);
  
  // 添加切换事件
  const toggleBtn = header.querySelector('.toggle-btn');
  toggleBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    content.classList.toggle('collapsed');
    toggleBtn.textContent = content.classList.contains('collapsed') ? '▶' : '▼';
  });
  
  return buttonContainer;
  */
}

// 显示通知
function showNotification(message, type = 'info') {
  // 移除现有通知
  const existing = document.querySelector('.email-helper-notification');
  if (existing) {
    existing.remove();
  }
  
  const notification = document.createElement('div');
  notification.className = `email-helper-notification ${type}`;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);
  
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// HTML转义
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// 原有的DOM监听和按钮添加功能已禁用
// 现在只使用悬浮球+侧边栏的方式
// 如需恢复原有工具栏，取消注释以下代码

/*
function observeDOM() {
  let lastAddedTime = 0;
  const addDebounceTime = 500;
  
  const observer = new MutationObserver(function(mutations) {
    const now = Date.now();
    if (now - lastAddedTime < addDebounceTime) {
      return;
    }
    
    const editors = document.querySelectorAll('div[role="textbox"][contenteditable="true"]');
    
    editors.forEach(editor => {
      let parent = editor.closest('div[role="main"], .dw, .editable, form, [aria-label*="compose"]');
      if (!parent) {
        parent = editor.parentElement;
      }
      
      if (parent && !parent.querySelector('.email-template-buttons')) {
        const ariaLabel = editor.getAttribute('aria-label') || '';
        if (ariaLabel.includes('搜索') || ariaLabel.includes('Search')) {
          return;
        }
        
        const buttonContainer = createTemplateButtons();
        
        if (editor.parentElement) {
          editor.parentElement.insertBefore(buttonContainer, editor);
          lastAddedTime = now;
          console.log('邮件回复助手：已添加快速回复按钮');
        }
      }
    });
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

function tryAddButtons() {
  const editors = document.querySelectorAll('div[role="textbox"][contenteditable="true"]');
  
  if (editors.length > 0) {
    editors.forEach(editor => {
      const ariaLabel = editor.getAttribute('aria-label') || '';
      if (ariaLabel.includes('搜索') || ariaLabel.includes('Search')) {
        return;
      }
      
      let parent = editor.closest('div[role="main"], .dw, .editable, form, [aria-label*="compose"]');
      if (!parent) {
        parent = editor.parentElement;
      }
      
      if (parent && !parent.querySelector('.email-template-buttons')) {
        const buttonContainer = createTemplateButtons();
        if (editor.parentElement) {
          editor.parentElement.insertBefore(buttonContainer, editor);
          console.log('邮件回复助手：已添加快速回复按钮');
        }
      }
    });
  }
}
*/

// 初始化
function init() {
  console.log('邮件回复助手已加载 v3.1 - 悬浮球模式');
  
  // 加载数据
  loadTemplateData();
  
  // 创建悬浮球
  setTimeout(() => {
    createFloatingBall();
  }, 1000);
  
  // 注意：原有的邮件编辑器下方工具栏已禁用
  // 现在只使用悬浮球+侧边栏的方式
  // 如需恢复，请取消注释 observeDOM 和 tryAddButtons 相关代码
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
