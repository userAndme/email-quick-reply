// 邮件回复助手 - 弹窗管理脚本 v2.0

// 数据结构
let appData = {
  categories: [],
  currentCategoryId: null
};

// 当前编辑状态
let editState = {
  mode: null, // 'category' or 'template'
  action: null, // 'add' or 'edit'
  categoryId: null,
  templateId: null
};

// 拖拽状态
let dragState = {
  draggedElement: null,
  draggedIndex: null,
  categoryId: null
};

// 初始化
document.addEventListener('DOMContentLoaded', function() {
  loadData();
  bindEvents();
  hideContextMenu();
});

// 加载数据
function loadData() {
  chrome.storage.sync.get(['emailTemplateData'], function(result) {
    if (result.emailTemplateData) {
      appData = result.emailTemplateData;
    } else {
      // 初始化默认数据
      appData = {
        categories: [
          {
            id: generateId(),
            name: '分类1',
            templates: [
              {
                id: generateId(),
                name: '自定义邮件模版名称1',
                content: '这是示例邮件模版内容1\n\n您可以在这里编写您的回复内容。'
              }
            ]
          }
        ],
        currentCategoryId: null
      };
      saveData();
    }
    
    renderCategoryTabs();
    
    // 默认选中第一个分类
    if (appData.categories.length > 0 && !appData.currentCategoryId) {
      selectCategory(appData.categories[0].id);
    } else if (appData.currentCategoryId) {
      selectCategory(appData.currentCategoryId);
    }
  });
}

// 保存数据
function saveData() {
  chrome.storage.sync.set({ emailTemplateData: appData }, function() {
    console.log('数据已保存');
  });
}

// 绑定事件
function bindEvents() {
  // 添加分类按钮
  document.getElementById('addCategoryBtn').addEventListener('click', function() {
    showEditDialog('category', 'add');
  });
  
  // 添加模板按钮
  document.getElementById('addTemplateBtn').addEventListener('click', function() {
    showEditDialog('template', 'add');
  });
  
  // 保存编辑
  document.getElementById('saveEditBtn').addEventListener('click', function() {
    saveEdit();
  });
  
  // 取消编辑
  document.getElementById('cancelEditBtn').addEventListener('click', function() {
    hideEditDialog();
  });
  
  // 对话框背景点击关闭
  document.querySelector('.dialog-overlay')?.addEventListener('click', function() {
    hideEditDialog();
  });
  
  // 点击页面其他地方关闭右键菜单
  document.addEventListener('click', function() {
    hideContextMenu();
  });
  
  // 阻止右键菜单的默认行为
  document.addEventListener('contextmenu', function(e) {
    if (!e.target.closest('.category-tab')) {
      e.preventDefault();
    }
  });
}

// 渲染分类标签
function renderCategoryTabs() {
  const tabsList = document.getElementById('categoryTabsList');
  
  if (appData.categories.length === 0) {
    tabsList.innerHTML = '<div style="color: #999; padding: 10px;">暂无分类</div>';
    return;
  }
  
  tabsList.innerHTML = '';
  
  appData.categories.forEach(category => {
    const tab = document.createElement('div');
    tab.className = 'category-tab';
    tab.textContent = category.name;
    tab.dataset.categoryId = category.id;
    
    if (category.id === appData.currentCategoryId) {
      tab.classList.add('active');
    }
    
    // 点击选中分类
    tab.addEventListener('click', function(e) {
      if (!e.target.closest('.category-tab')) return;
      selectCategory(category.id);
    });
    
    // 右键菜单
    tab.addEventListener('contextmenu', function(e) {
      e.preventDefault();
      e.stopPropagation();
      showContextMenu(e.clientX, e.clientY, 'category', category.id);
    });
    
    tabsList.appendChild(tab);
  });
}

// 选择分类
function selectCategory(categoryId) {
  appData.currentCategoryId = categoryId;
  saveData();
  
  renderCategoryTabs();
  renderTemplateList(categoryId);
  
  // 显示添加模板按钮
  document.getElementById('addTemplateBtn').style.display = 'block';
}

// 渲染模板列表
function renderTemplateList(categoryId) {
  const category = appData.categories.find(c => c.id === categoryId);
  if (!category) return;
  
  const container = document.getElementById('templateListContainer');
  
  if (!category.templates || category.templates.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📝</div>
        <div class="empty-state-text">暂无模板，点击下方按钮添加</div>
      </div>
    `;
    return;
  }
  
  container.innerHTML = '';
  
  category.templates.forEach((template, index) => {
    const card = createTemplateCard(template, index, categoryId);
    container.appendChild(card);
  });
}

// 创建模板卡片
function createTemplateCard(template, index, categoryId) {
  const card = document.createElement('div');
  card.className = 'template-card';
  card.dataset.templateId = template.id;
  card.dataset.index = index;
  card.draggable = true;
  
  card.innerHTML = `
    <div class="template-card-header">
      <div class="template-name">
        <span class="drag-handle" title="拖动排序">☰</span>
        <span>${escapeHtml(template.name)}</span>
        <span style="margin-left: auto;">✏️</span>
      </div>
      <div class="template-actions">
        <button class="template-action-btn copy-btn">复制</button>
      </div>
    </div>
    <div class="template-content">
      ${escapeHtml(template.content)}
    </div>
  `;
  
  let clickTimer = null;
  let clickCount = 0;
  
  // 单击复制，双击展开
  card.addEventListener('click', function(e) {
    // 如果点击的是按钮，不处理
    if (e.target.closest('.template-action-btn') || e.target.closest('.drag-handle')) {
      return;
    }
    
    clickCount++;
    
    if (clickCount === 1) {
      // 第一次点击，等待判断是否有第二次点击
      clickTimer = setTimeout(() => {
        // 单击 - 复制内容
        copyTemplateContent(template.content);
        clickCount = 0;
      }, 250);
    } else if (clickCount === 2) {
      // 双击 - 展开/收起内容
      clearTimeout(clickTimer);
      clickCount = 0;
      const contentEl = card.querySelector('.template-content');
      contentEl.classList.toggle('expanded');
    }
  });
  
  // 复制按钮
  const copyBtn = card.querySelector('.copy-btn');
  copyBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    copyTemplateContent(template.content);
  });
  
  // 编辑图标
  const editIcon = card.querySelector('.template-name span:last-child');
  editIcon.style.cursor = 'pointer';
  editIcon.addEventListener('click', function(e) {
    e.stopPropagation();
    showEditDialog('template', 'edit', categoryId, template.id);
  });
  
  // 右键菜单
  card.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    e.stopPropagation();
    showContextMenu(e.clientX, e.clientY, 'template', categoryId, template.id);
  });
  
  // 拖拽事件
  setupDragEvents(card, index, categoryId);
  
  return card;
}

// 设置拖拽事件
function setupDragEvents(card, index, categoryId) {
  card.addEventListener('dragstart', function(e) {
    dragState.draggedElement = card;
    dragState.draggedIndex = index;
    dragState.categoryId = categoryId;
    card.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
  });
  
  card.addEventListener('dragend', function(e) {
    card.classList.remove('dragging');
    dragState.draggedElement = null;
    dragState.draggedIndex = null;
    dragState.categoryId = null;
    
    // 移除所有拖拽样式
    document.querySelectorAll('.template-card').forEach(c => {
      c.classList.remove('drag-over');
    });
  });
  
  card.addEventListener('dragover', function(e) {
    e.preventDefault();
    if (dragState.draggedElement === card) return;
    
    const afterElement = getDragAfterElement(e.clientY);
    const category = appData.categories.find(c => c.id === categoryId);
    if (!category) return;
    
    card.classList.add('drag-over');
  });
  
  card.addEventListener('dragleave', function(e) {
    card.classList.remove('drag-over');
  });
  
  card.addEventListener('drop', function(e) {
    e.preventDefault();
    card.classList.remove('drag-over');
    
    if (dragState.draggedElement === card) return;
    
    const category = appData.categories.find(c => c.id === categoryId);
    if (!category || !category.templates) return;
    
    const fromIndex = dragState.draggedIndex;
    const toIndex = parseInt(card.dataset.index);
    
    // 重新排序
    const [movedItem] = category.templates.splice(fromIndex, 1);
    category.templates.splice(toIndex, 0, movedItem);
    
    saveData();
    renderTemplateList(categoryId);
  });
}

// 获取拖拽后的位置
function getDragAfterElement(y) {
  const draggableElements = [...document.querySelectorAll('.template-card:not(.dragging)')];
  
  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    
    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// 复制模板内容
function copyTemplateContent(content) {
  navigator.clipboard.writeText(content).then(() => {
    showToast('✅ 已复制到剪贴板');
  }).catch(err => {
    console.error('复制失败:', err);
    showToast('❌ 复制失败', 'error');
  });
}

// 显示编辑对话框
function showEditDialog(mode, action, categoryId = null, templateId = null) {
  editState = { mode, action, categoryId: categoryId || appData.currentCategoryId, templateId };
  
  const dialog = document.getElementById('editDialog');
  const dialogTitle = document.getElementById('dialogTitle');
  const nameLabel = document.getElementById('nameLabel');
  const contentGroup = document.getElementById('contentGroup');
  const editName = document.getElementById('editName');
  const editContent = document.getElementById('editContent');
  
  // 重置表单
  editName.value = '';
  editContent.value = '';
  
  if (mode === 'category') {
    dialogTitle.textContent = action === 'add' ? '添加分类' : '编辑分类';
    nameLabel.textContent = '分类名称：';
    contentGroup.style.display = 'none';
    
    if (action === 'edit') {
      const category = appData.categories.find(c => c.id === categoryId);
      if (category) {
        editName.value = category.name;
      }
    }
  } else {
    dialogTitle.textContent = action === 'add' ? '添加模板' : '编辑模板';
    nameLabel.textContent = '模板名称：';
    contentGroup.style.display = 'block';
    
    if (action === 'edit') {
      const category = appData.categories.find(c => c.id === categoryId);
      const template = category?.templates.find(t => t.id === templateId);
      if (template) {
        editName.value = template.name;
        editContent.value = template.content;
      }
    }
  }
  
  dialog.style.display = 'flex';
  editName.focus();
}

// 隐藏编辑对话框
function hideEditDialog() {
  document.getElementById('editDialog').style.display = 'none';
  editState = { mode: null, action: null, categoryId: null, templateId: null };
}

// 保存编辑
function saveEdit() {
  const name = document.getElementById('editName').value.trim();
  const content = document.getElementById('editContent').value.trim();
  
  if (!name) {
    showToast('❌ 请输入名称', 'error');
    return;
  }
  
  if (editState.mode === 'template' && !content) {
    showToast('❌ 请输入模板内容', 'error');
    return;
  }
  
  if (editState.mode === 'category') {
    if (editState.action === 'add') {
      // 添加新分类
      const newCategory = {
        id: generateId(),
        name: name,
        templates: []
      };
      appData.categories.push(newCategory);
      showToast('✅ 分类已添加');
      selectCategory(newCategory.id);
    } else {
      // 编辑分类
      const category = appData.categories.find(c => c.id === editState.categoryId);
      if (category) {
        category.name = name;
        showToast('✅ 分类已更新');
        renderCategoryTabs();
      }
    }
  } else {
    const category = appData.categories.find(c => c.id === editState.categoryId);
    if (!category) return;
    
    if (editState.action === 'add') {
      // 添加新模板
      if (!category.templates) category.templates = [];
      category.templates.push({
        id: generateId(),
        name: name,
        content: content
      });
      showToast('✅ 模板已添加');
    } else {
      // 编辑模板
      const template = category.templates.find(t => t.id === editState.templateId);
      if (template) {
        template.name = name;
        template.content = content;
        showToast('✅ 模板已更新');
      }
    }
    
    renderTemplateList(editState.categoryId);
  }
  
  saveData();
  hideEditDialog();
}

// 显示右键菜单
function showContextMenu(x, y, type, categoryId, templateId = null) {
  const menu = document.getElementById('contextMenu');
  
  menu.style.display = 'block';
  menu.style.left = x + 'px';
  menu.style.top = y + 'px';
  
  // 移除之前的事件监听
  const newMenu = menu.cloneNode(true);
  menu.parentNode.replaceChild(newMenu, menu);
  
  const editItem = newMenu.querySelector('[data-action="edit"]');
  const deleteItem = newMenu.querySelector('[data-action="delete"]');
  
  editItem.addEventListener('click', function(e) {
    e.stopPropagation();
    hideContextMenu();
    showEditDialog(type, 'edit', categoryId, templateId);
  });
  
  deleteItem.addEventListener('click', function(e) {
    e.stopPropagation();
    hideContextMenu();
    if (type === 'category') {
      deleteCategory(categoryId);
    } else {
      deleteTemplate(categoryId, templateId);
    }
  });
}

// 隐藏右键菜单
function hideContextMenu() {
  const menu = document.getElementById('contextMenu');
  if (menu) {
    menu.style.display = 'none';
  }
}

// 删除分类
function deleteCategory(categoryId) {
  if (!confirm('确定要删除这个分类吗？分类下的所有模板也会被删除。')) {
    return;
  }
  
  const index = appData.categories.findIndex(c => c.id === categoryId);
  if (index !== -1) {
    appData.categories.splice(index, 1);
    
    if (appData.currentCategoryId === categoryId) {
      appData.currentCategoryId = null;
      document.getElementById('templateListContainer').innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📝</div>
          <div class="empty-state-text">请选择或创建一个分类</div>
        </div>
      `;
      document.getElementById('addTemplateBtn').style.display = 'none';
    }
    
    saveData();
    renderCategoryTabs();
    showToast('✅ 分类已删除');
    
    // 如果还有分类，选中第一个
    if (appData.categories.length > 0) {
      selectCategory(appData.categories[0].id);
    }
  }
}

// 删除模板
function deleteTemplate(categoryId, templateId) {
  if (!confirm('确定要删除这个模板吗？')) {
    return;
  }
  
  const category = appData.categories.find(c => c.id === categoryId);
  if (category && category.templates) {
    const index = category.templates.findIndex(t => t.id === templateId);
    if (index !== -1) {
      category.templates.splice(index, 1);
      saveData();
      renderTemplateList(categoryId);
      showToast('✅ 模板已删除');
    }
  }
}

// 显示提示
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = 'toast';
  if (type) {
    toast.classList.add(type);
  }
  toast.style.display = 'block';
  
  setTimeout(() => {
    toast.style.display = 'none';
  }, 2000);
}

// 生成唯一ID
function generateId() {
  return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// HTML转义
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
