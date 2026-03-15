// 丰泽区应急物资管理平台 - 前端逻辑
const PAGE_SIZE = 15;

// ===== 工具函数 =====
function fmt(n) {
  if (!n && n !== 0) return '—';
  return Number(n).toLocaleString('zh-CN');
}
function fmtMoney(n) {
  if (!n && n !== 0) return '—';
  return '¥' + Number(n).toLocaleString('zh-CN', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}
function escHtml(s) {
  if (!s) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
let _toastTimer;
function toast(msg, type = '') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = 'show' + (type ? ' ' + type : '');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => { el.className = ''; }, 2600);
}
function confirm(msg, cb) {
  if (window.confirm(msg)) cb();
}

// ===== 状态 =====
let state = {
  page: 'dashboard',      // dashboard | inventory | transactions | warehouses
  warehouseFilter: '',
  categoryFilter: '',
  keyword: '',
  currentPage: 1,
  editingItem: null,       // null = add, id = edit
  detailItem: null,
  txFilter: { warehouseId: '', type: '' },
  txPage: 1,
};

// ===== 侧边栏渲染 =====
function renderSidebar() {
  const navItems = [
    { id: 'dashboard',     icon: '📊', label: '总览仪表盘' },
    { id: 'inventory',     icon: '📦', label: '物资管理' },
    { id: 'transactions',  icon: '🔄', label: '出入库管理' },
    { id: 'warehouses',    icon: '🏭', label: '仓库概览' },
  ];
  const warehouseItems = DB.getWarehouses().map(w => {
    const wItems = DB.getItems({ warehouseId: w.id });
    return `<div class="sidebar-item ${state.page === 'inventory' && state.warehouseFilter === w.id ? 'active' : ''}"
      onclick="gotoWarehouse('${w.id}')">
      <span class="icon">🏪</span>${escHtml(w.name)}
      <span class="badge">${wItems.length}</span>
    </div>`;
  }).join('');

  document.getElementById('sidebar').innerHTML = `
    <div class="sidebar-section">
      <div class="sidebar-section-title">功能导航</div>
      ${navItems.map(n => `
        <div class="sidebar-item ${state.page === n.id && !state.warehouseFilter ? 'active' : ''}"
          onclick="navigate('${n.id}')">
          <span class="icon">${n.icon}</span>${n.label}
        </div>`).join('')}
    </div>
    <div class="sidebar-section">
      <div class="sidebar-section-title">仓库快捷</div>
      ${warehouseItems}
    </div>`;
}

function navigate(page) {
  state.page = page;
  state.warehouseFilter = '';
  state.categoryFilter = '';
  state.keyword = '';
  state.currentPage = 1;
  render();
}
function gotoWarehouse(wid) {
  state.page = 'inventory';
  state.warehouseFilter = wid;
  state.categoryFilter = '';
  state.keyword = '';
  state.currentPage = 1;
  render();
}

// ===== 主渲染 =====
function render() {
  renderSidebar();
  const main = document.getElementById('main-content');
  if (state.page === 'dashboard')    main.innerHTML = renderDashboard();
  else if (state.page === 'inventory') main.innerHTML = renderInventory();
  else if (state.page === 'transactions') main.innerHTML = renderTransactions();
  else if (state.page === 'warehouses') main.innerHTML = renderWarehouses();
  bindEvents();
}

// ===== 仪表盘 =====
function renderDashboard() {
  const stats = DB.stats();
  const allItems = DB.getItems();
  const totalTypes = allItems.length;
  const totalQty = allItems.reduce((s, i) => s + (Number(i.qty) || 0), 0);
  const totalValue = allItems.reduce((s, i) => s + (Number(i.qty) || 0) * (Number(i.unitPrice) || 0), 0);
  const txs = DB.getTransactions();

  const warehouseCards = Object.values(stats).map(w => `
    <tr>
      <td>${escHtml(w.name)}</td>
      <td class="td-num">${fmt(w.totalTypes)} 种</td>
      <td class="td-num">${fmt(w.totalQty)} 件</td>
      <td class="td-num">${fmtMoney(w.totalValue)}</td>
    </tr>`).join('');

  const recentTx = txs.slice(0, 8).map(tx => {
    const item = DB.getItem(tx.itemId);
    return `<tr>
      <td>${tx.date}</td>
      <td>${item ? escHtml(item.name) : '—'}</td>
      <td>${item ? `<span class="tag tag-${item.warehouseId}">${DB.getWarehouseName(item.warehouseId)}</span>` : ''}</td>
      <td><span class="tag tag-${tx.type}">${tx.type === 'in' ? '入库' : '出库'}</span></td>
      <td class="td-num">${fmt(tx.qty)}</td>
      <td>${escHtml(tx.operator)}</td>
      <td>${escHtml(tx.reason)}</td>
    </tr>`;
  }).join('');

  const catStats = DB.getCategories().map(c => {
    const items = DB.getItems({ category: c.id });
    const qty = items.reduce((s, i) => s + (Number(i.qty) || 0), 0);
    return `<tr>
      <td><span class="tag tag-${c.id}">${escHtml(c.name)}</span></td>
      <td class="td-num">${items.length} 种</td>
      <td class="td-num">${fmt(qty)} 件</td>
    </tr>`;
  }).join('');

  return `
    <div class="page-header">
      <div class="page-title">总览仪表盘</div>
      <div style="font-size:12px;color:var(--gray)">丰泽区应急物资管理平台 · 数据截至 2025-07-24</div>
    </div>

    <div class="stat-grid">
      <div class="stat-card red">
        <div class="icon">📦</div>
        <div class="info"><div class="num">${totalTypes}</div><div class="label">物资品种数（件）</div></div>
      </div>
      <div class="stat-card blue">
        <div class="icon">🔢</div>
        <div class="info"><div class="num">${fmt(totalQty)}</div><div class="label">物资总数量</div></div>
      </div>
      <div class="stat-card green">
        <div class="icon">💰</div>
        <div class="info"><div class="num" style="font-size:16px">${fmtMoney(totalValue)}</div><div class="label">物资总价值</div></div>
      </div>
      <div class="stat-card orange">
        <div class="icon">🏭</div>
        <div class="info"><div class="num">${DB.getWarehouses().length}</div><div class="label">仓库数量</div></div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
      <div class="table-wrap">
        <div style="padding:12px 16px;font-weight:700;border-bottom:1px solid var(--border)">各仓库汇总</div>
        <table><thead><tr><th>仓库</th><th>品种</th><th>总数量</th><th>总价值</th></tr></thead>
        <tbody>${warehouseCards}</tbody></table>
      </div>
      <div class="table-wrap">
        <div style="padding:12px 16px;font-weight:700;border-bottom:1px solid var(--border)">物资分类统计</div>
        <table><thead><tr><th>分类</th><th>品种</th><th>总数量</th></tr></thead>
        <tbody>${catStats}</tbody></table>
      </div>
    </div>

    <div class="table-wrap">
      <div style="padding:12px 16px;font-weight:700;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center">
        近期出入库记录
        <button class="btn btn-outline btn-sm" onclick="navigate('transactions')">查看全部</button>
      </div>
      <div class="table-scroll">
        <table><thead><tr><th>日期</th><th>物资名称</th><th>仓库</th><th>类型</th><th>数量</th><th>操作人</th><th>原因</th></tr></thead>
        <tbody>${recentTx || '<tr><td colspan="7" class="empty-state">暂无记录</td></tr>'}</tbody></table>
      </div>
    </div>`;
}

// ===== 物资管理 =====
function renderInventory() {
  const warehouses = DB.getWarehouses();
  const categories = DB.getCategories();
  const items = DB.getItems({
    warehouseId: state.warehouseFilter,
    category: state.categoryFilter,
    keyword: state.keyword
  });

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  if (state.currentPage > totalPages) state.currentPage = totalPages;
  const pageItems = items.slice((state.currentPage - 1) * PAGE_SIZE, state.currentPage * PAGE_SIZE);

  const wTitle = state.warehouseFilter ? DB.getWarehouseName(state.warehouseFilter) : '全部仓库';

  const rows = pageItems.map(item => `
    <tr>
      <td>${item.id}</td>
      <td><strong>${escHtml(item.name)}</strong></td>
      <td>${escHtml(item.brand) || '—'}</td>
      <td><span class="tag tag-${item.warehouseId}">${DB.getWarehouseName(item.warehouseId)}</span></td>
      <td><span class="tag tag-${item.category}">${DB.getCategoryName(item.category)}</span></td>
      <td class="td-num">${fmt(item.qty)} ${escHtml(item.unit)}</td>
      <td class="td-num">${fmtMoney(item.unitPrice)}</td>
      <td class="td-num">${fmtMoney(Number(item.qty) * Number(item.unitPrice))}</td>
      <td>${item.purchaseDate || '—'}</td>
      <td class="td-actions">
        <button class="btn btn-outline btn-sm" onclick="showDetail(${item.id})">详情</button>
        <button class="btn btn-blue btn-sm" onclick="showInOut(${item.id}, 'in')">入库</button>
        <button class="btn btn-outline btn-sm" style="color:var(--orange);border-color:var(--orange)" onclick="showInOut(${item.id}, 'out')">出库</button>
        <button class="btn btn-outline btn-sm" onclick="showEdit(${item.id})">编辑</button>
        <button class="btn btn-danger btn-sm" onclick="deleteItem(${item.id})">删除</button>
      </td>
    </tr>`).join('');

  const pagination = renderPagination(state.currentPage, totalPages, 'changePage');

  const totalValue = items.reduce((s, i) => s + (Number(i.qty) || 0) * (Number(i.unitPrice) || 0), 0);

  return `
    <div class="breadcrumb">
      <a onclick="navigate('dashboard')">首页</a> › 物资管理
      ${state.warehouseFilter ? ` › ${wTitle}` : ''}
    </div>
    <div class="page-header">
      <div class="page-title">物资管理 <small>${items.length} 条记录</small></div>
      <button class="btn btn-primary" onclick="showAdd()">＋ 新增物资</button>
    </div>

    <div class="toolbar">
      <div class="toolbar-group">
        <span style="font-size:12px;color:var(--gray);font-weight:600">仓库：</span>
        <div class="filter-tabs">
          <button class="filter-tab ${!state.warehouseFilter ? 'active' : ''}" onclick="setWFilter('')">全部</button>
          ${warehouses.map(w => `<button class="filter-tab ${state.warehouseFilter === w.id ? 'active' : ''}" onclick="setWFilter('${w.id}')">${escHtml(w.name)}</button>`).join('')}
        </div>
      </div>
      <div class="toolbar-group">
        <span style="font-size:12px;color:var(--gray);font-weight:600">分类：</span>
        <div class="filter-tabs">
          <button class="filter-tab ${!state.categoryFilter ? 'active' : ''}" onclick="setCFilter('')">全部</button>
          ${categories.map(c => `<button class="filter-tab ${state.categoryFilter === c.id ? 'active' : ''}" onclick="setCFilter('${c.id}')">${escHtml(c.name)}</button>`).join('')}
        </div>
      </div>
      <div class="spacer"></div>
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input type="text" placeholder="搜索物资名称/品牌..." value="${escHtml(state.keyword)}" oninput="setKeyword(this.value)" id="kw-input">
      </div>
    </div>

    <div class="table-wrap">
      <div class="table-scroll">
        <table>
          <thead><tr>
            <th>编号</th><th>物资名称</th><th>品牌/规格</th>
            <th>仓库</th><th>分类</th>
            <th>数量</th><th>单价</th><th>总价</th><th>购置日期</th><th>操作</th>
          </tr></thead>
          <tbody>${rows || `<tr><td colspan="10"><div class="empty-state"><div class="icon">📭</div><p>暂无物资数据</p></div></td></tr>`}</tbody>
        </table>
      </div>
      <div class="table-footer">
        <span>共 ${items.length} 条 · 总价值 ${fmtMoney(totalValue)}</span>
        ${pagination}
      </div>
    </div>`;
}

// ===== 出入库管理 =====
function renderTransactions() {
  const warehouses = DB.getWarehouses();
  const txs = DB.getTransactions({
    warehouseId: state.txFilter.warehouseId,
    type: state.txFilter.type
  });
  const totalPages = Math.max(1, Math.ceil(txs.length / PAGE_SIZE));
  if (state.txPage > totalPages) state.txPage = totalPages;
  const pageTxs = txs.slice((state.txPage - 1) * PAGE_SIZE, state.txPage * PAGE_SIZE);
  const pagination = renderPagination(state.txPage, totalPages, 'changeTxPage');

  const rows = pageTxs.map(tx => {
    const item = DB.getItem(tx.itemId);
    return `<tr>
      <td>${tx.id}</td>
      <td>${tx.date}</td>
      <td>${item ? escHtml(item.name) : '—'}</td>
      <td>${item ? `<span class="tag tag-${item.warehouseId}">${DB.getWarehouseName(item.warehouseId)}</span>` : '—'}</td>
      <td><span class="tag tag-${tx.type}">${tx.type === 'in' ? '📥 入库' : '📤 出库'}</span></td>
      <td class="td-num">${fmt(tx.qty)}</td>
      <td>${escHtml(tx.operator)}</td>
      <td>${escHtml(tx.reason)}</td>
      <td>${escHtml(tx.remark) || '—'}</td>
    </tr>`;
  }).join('');

  return `
    <div class="breadcrumb"><a onclick="navigate('dashboard')">首页</a> › 出入库管理</div>
    <div class="page-header">
      <div class="page-title">出入库管理 <small>${txs.length} 条记录</small></div>
      <button class="btn btn-primary" onclick="showTxAdd()">＋ 新增出入库记录</button>
    </div>
    <div class="toolbar">
      <div class="toolbar-group">
        <span style="font-size:12px;color:var(--gray);font-weight:600">仓库：</span>
        <div class="filter-tabs">
          <button class="filter-tab ${!state.txFilter.warehouseId ? 'active' : ''}" onclick="setTxWFilter('')">全部</button>
          ${warehouses.map(w => `<button class="filter-tab ${state.txFilter.warehouseId === w.id ? 'active' : ''}" onclick="setTxWFilter('${w.id}')">${escHtml(w.name)}</button>`).join('')}
        </div>
      </div>
      <div class="toolbar-group">
        <span style="font-size:12px;color:var(--gray);font-weight:600">类型：</span>
        <div class="filter-tabs">
          <button class="filter-tab ${!state.txFilter.type ? 'active' : ''}" onclick="setTxTypeFilter('')">全部</button>
          <button class="filter-tab ${state.txFilter.type === 'in' ? 'active' : ''}" onclick="setTxTypeFilter('in')">入库</button>
          <button class="filter-tab ${state.txFilter.type === 'out' ? 'active' : ''}" onclick="setTxTypeFilter('out')">出库</button>
        </div>
      </div>
    </div>
    <div class="table-wrap">
      <div class="table-scroll">
        <table>
          <thead><tr>
            <th>记录号</th><th>日期</th><th>物资名称</th><th>仓库</th>
            <th>类型</th><th>数量</th><th>操作人</th><th>原因</th><th>备注</th>
          </tr></thead>
          <tbody>${rows || `<tr><td colspan="9"><div class="empty-state"><div class="icon">📋</div><p>暂无出入库记录</p></div></td></tr>`}</tbody>
        </table>
      </div>
      <div class="table-footer">
        <span>共 ${txs.length} 条记录</span>
        ${pagination}
      </div>
    </div>`;
}

// ===== 仓库概览 =====
function renderWarehouses() {
  const warehouses = DB.getWarehouses();
  const categories = DB.getCategories();

  const cards = warehouses.map(w => {
    const wItems = DB.getItems({ warehouseId: w.id });
    const totalQty   = wItems.reduce((s, i) => s + (Number(i.qty) || 0), 0);
    const totalValue = wItems.reduce((s, i) => s + (Number(i.qty) || 0) * (Number(i.unitPrice) || 0), 0);
    const catRows = categories.map(c => {
      const cItems = wItems.filter(i => i.category === c.id);
      if (!cItems.length) return '';
      const qty = cItems.reduce((s, i) => s + (Number(i.qty) || 0), 0);
      return `<tr>
        <td><span class="tag tag-${c.id}">${escHtml(c.name)}</span></td>
        <td class="td-num">${cItems.length} 种</td>
        <td class="td-num">${fmt(qty)} 件</td>
      </tr>`;
    }).join('');
    return `
      <div style="background:#fff;border-radius:var(--radius);box-shadow:var(--shadow);margin-bottom:20px">
        <div style="padding:14px 20px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between">
          <div>
            <span style="font-size:18px;font-weight:700">🏪 ${escHtml(w.name)}</span>
            <span class="tag tag-${w.id}" style="margin-left:10px">${w.id.toUpperCase()}</span>
          </div>
          <button class="btn btn-primary btn-sm" onclick="gotoWarehouse('${w.id}')">查看明细</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:0;border-bottom:1px solid var(--border)">
          <div style="padding:16px 20px;text-align:center;border-right:1px solid var(--border)">
            <div style="font-size:24px;font-weight:700;color:var(--red)">${wItems.length}</div>
            <div style="font-size:12px;color:var(--gray);margin-top:4px">物资品种</div>
          </div>
          <div style="padding:16px 20px;text-align:center;border-right:1px solid var(--border)">
            <div style="font-size:24px;font-weight:700;color:var(--blue)">${fmt(totalQty)}</div>
            <div style="font-size:12px;color:var(--gray);margin-top:4px">总数量</div>
          </div>
          <div style="padding:16px 20px;text-align:center">
            <div style="font-size:20px;font-weight:700;color:var(--green)">${fmtMoney(totalValue)}</div>
            <div style="font-size:12px;color:var(--gray);margin-top:4px">总价值</div>
          </div>
        </div>
        <div style="padding:14px">
          <table style="width:100%">
            <thead><tr><th>分类</th><th>品种数</th><th>数量</th></tr></thead>
            <tbody>${catRows}</tbody>
          </table>
        </div>
      </div>`;
  }).join('');

  return `
    <div class="breadcrumb"><a onclick="navigate('dashboard')">首页</a> › 仓库概览</div>
    <div class="page-header">
      <div class="page-title">仓库概览</div>
    </div>
    ${cards}`;
}

// ===== 分页组件 =====
function renderPagination(cur, total, fn) {
  if (total <= 1) return '';
  let btns = `<button class="page-btn" onclick="${fn}(${cur - 1})" ${cur <= 1 ? 'disabled' : ''}>‹</button>`;
  const range = [];
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || Math.abs(i - cur) <= 2) range.push(i);
    else if (range[range.length - 1] !== '…') range.push('…');
  }
  for (const p of range) {
    if (p === '…') btns += `<span class="page-btn" style="cursor:default">…</span>`;
    else btns += `<button class="page-btn ${p === cur ? 'active' : ''}" onclick="${fn}(${p})">${p}</button>`;
  }
  btns += `<button class="page-btn" onclick="${fn}(${cur + 1})" ${cur >= total ? 'disabled' : ''}>›</button>`;
  return `<div class="pagination">${btns}</div>`;
}

// ===== 过滤器事件 =====
function setWFilter(v) { state.warehouseFilter = v; state.currentPage = 1; render(); }
function setCFilter(v) { state.categoryFilter = v; state.currentPage = 1; render(); }
function setKeyword(v) { state.keyword = v; state.currentPage = 1; renderInventoryInplace(); }
function changePage(p)  { state.currentPage = p; render(); }
function setTxWFilter(v)    { state.txFilter.warehouseId = v; state.txPage = 1; render(); }
function setTxTypeFilter(v) { state.txFilter.type = v; state.txPage = 1; render(); }
function changeTxPage(p)    { state.txPage = p; render(); }

function renderInventoryInplace() {
  document.getElementById('main-content').innerHTML = renderInventory();
  bindEvents();
  document.getElementById('kw-input')?.focus();
}

// ===== 弹窗管理 =====
function openModal(html) {
  let overlay = document.getElementById('modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'modal-overlay';
    overlay.className = 'modal-overlay';
    overlay.onclick = (e) => { if (e.target === overlay) closeModal(); };
    document.body.appendChild(overlay);
  }
  overlay.innerHTML = html;
  overlay.style.display = 'flex';
}
function closeModal() {
  const el = document.getElementById('modal-overlay');
  if (el) el.style.display = 'none';
}

// ===== 新增/编辑物资 =====
function showAdd() {
  state.editingItem = null;
  openModal(buildItemForm(null));
}
function showEdit(id) {
  state.editingItem = id;
  const item = DB.getItem(id);
  openModal(buildItemForm(item));
}
function buildItemForm(item) {
  const isEdit = !!item;
  const warehouseOpts = DB.getWarehouses().map(w =>
    `<option value="${w.id}" ${item?.warehouseId === w.id ? 'selected' : ''}>${escHtml(w.name)}</option>`).join('');
  const catOpts = DB.getCategories().map(c =>
    `<option value="${c.id}" ${item?.category === c.id ? 'selected' : ''}>${escHtml(c.name)}</option>`).join('');
  return `
    <div class="modal">
      <div class="modal-header">
        ${isEdit ? '✏️ 编辑物资' : '➕ 新增物资'}
        <button class="close-btn" onclick="closeModal()">✕</button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="form-group">
            <label>物资名称 <span class="required">*</span></label>
            <input class="form-control" id="f-name" placeholder="请输入物资名称" value="${escHtml(item?.name || '')}">
          </div>
          <div class="form-group">
            <label>品牌/规格</label>
            <input class="form-control" id="f-brand" placeholder="如 DK-90 或 80*50CM" value="${escHtml(item?.brand || '')}">
          </div>
          <div class="form-group">
            <label>所属仓库 <span class="required">*</span></label>
            <select class="form-control" id="f-warehouse"><option value="">-- 请选择 --</option>${warehouseOpts}</select>
          </div>
          <div class="form-group">
            <label>物资分类 <span class="required">*</span></label>
            <select class="form-control" id="f-category"><option value="">-- 请选择 --</option>${catOpts}</select>
          </div>
          <div class="form-group">
            <label>单位 <span class="required">*</span></label>
            <input class="form-control" id="f-unit" placeholder="如 台、套、个、把…" value="${escHtml(item?.unit || '')}">
          </div>
          <div class="form-group">
            <label>数量 <span class="required">*</span></label>
            <input class="form-control" id="f-qty" type="number" min="0" placeholder="请输入数量" value="${item?.qty ?? ''}">
          </div>
          <div class="form-group">
            <label>单价（元）</label>
            <input class="form-control" id="f-price" type="number" min="0" step="0.01" placeholder="请输入单价" value="${item?.unitPrice ?? ''}">
          </div>
          <div class="form-group">
            <label>购置日期</label>
            <input class="form-control" id="f-date" type="date" value="${item?.purchaseDate || ''}">
          </div>
          <div class="form-group full">
            <label>备注</label>
            <textarea class="form-control textarea" id="f-remark" placeholder="选填">${escHtml(item?.remark || '')}</textarea>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="saveItem(${item?.id || 'null'})">保存</button>
      </div>
    </div>`;
}
function saveItem(id) {
  const name      = document.getElementById('f-name').value.trim();
  const brand     = document.getElementById('f-brand').value.trim();
  const warehouseId = document.getElementById('f-warehouse').value;
  const category  = document.getElementById('f-category').value;
  const unit      = document.getElementById('f-unit').value.trim();
  const qty       = parseFloat(document.getElementById('f-qty').value) || 0;
  const unitPrice = parseFloat(document.getElementById('f-price').value) || 0;
  const purchaseDate = document.getElementById('f-date').value;
  const remark    = document.getElementById('f-remark').value.trim();

  if (!name)        { toast('请填写物资名称', 'error'); return; }
  if (!warehouseId) { toast('请选择所属仓库', 'error'); return; }
  if (!category)    { toast('请选择物资分类', 'error'); return; }
  if (!unit)        { toast('请填写单位', 'error'); return; }

  const data = { name, brand, warehouseId, category, unit, qty, unitPrice, purchaseDate, remark };
  if (id) {
    DB.updateItem(id, data);
    toast('物资信息已更新', 'success');
  } else {
    DB.addItem(data);
    toast('物资新增成功', 'success');
  }
  closeModal();
  render();
}

// ===== 删除物资 =====
function deleteItem(id) {
  const item = DB.getItem(id);
  if (!item) return;
  confirm(`确认删除物资「${item.name}」？此操作不可恢复。`, () => {
    DB.deleteItem(id);
    toast('已删除', 'success');
    render();
  });
}

// ===== 物资详情 =====
function showDetail(id) {
  const item = DB.getItem(id);
  if (!item) return;
  const txs = DB.getTransactions({ itemId: id });
  const txRows = txs.map(tx => `
    <tr>
      <td>${tx.date}</td>
      <td><span class="tag tag-${tx.type}">${tx.type === 'in' ? '入库' : '出库'}</span></td>
      <td>${fmt(tx.qty)}</td>
      <td>${escHtml(tx.operator)}</td>
      <td>${escHtml(tx.reason)}</td>
    </tr>`).join('');
  openModal(`
    <div class="modal" style="max-width:640px">
      <div class="modal-header">📋 物资详情<button class="close-btn" onclick="closeModal()">✕</button></div>
      <div class="modal-body">
        <div class="detail-grid">
          <div class="detail-label">物资名称</div><div class="detail-value">${escHtml(item.name)}</div>
          <div class="detail-label">品牌/规格</div><div class="detail-value">${escHtml(item.brand) || '—'}</div>
          <div class="detail-label">所属仓库</div><div class="detail-value"><span class="tag tag-${item.warehouseId}">${DB.getWarehouseName(item.warehouseId)}</span></div>
          <div class="detail-label">物资分类</div><div class="detail-value"><span class="tag tag-${item.category}">${DB.getCategoryName(item.category)}</span></div>
          <div class="detail-label">单位</div><div class="detail-value">${escHtml(item.unit)}</div>
          <div class="detail-label">当前数量</div><div class="detail-value td-num">${fmt(item.qty)}</div>
          <div class="detail-label">单价</div><div class="detail-value td-num">${fmtMoney(item.unitPrice)}</div>
          <div class="detail-label">总价值</div><div class="detail-value td-num">${fmtMoney(Number(item.qty) * Number(item.unitPrice))}</div>
          <div class="detail-label">购置日期</div><div class="detail-value">${item.purchaseDate || '—'}</div>
          <div class="detail-label full">备注</div><div class="detail-value full">${escHtml(item.remark) || '—'}</div>
        </div>
        <div style="margin-top:16px;font-weight:700;margin-bottom:8px">出入库记录（${txs.length} 条）</div>
        ${txs.length ? `<table style="width:100%"><thead><tr><th>日期</th><th>类型</th><th>数量</th><th>操作人</th><th>原因</th></tr></thead>
        <tbody>${txRows}</tbody></table>` : '<div style="color:var(--gray);font-size:13px">暂无记录</div>'}
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeModal()">关闭</button>
        <button class="btn btn-blue" onclick="closeModal();showInOut(${item.id},'in')">入库</button>
        <button class="btn btn-outline" style="color:var(--orange);border-color:var(--orange)" onclick="closeModal();showInOut(${item.id},'out')">出库</button>
        <button class="btn btn-primary" onclick="closeModal();showEdit(${item.id})">编辑</button>
      </div>
    </div>`);
}

// ===== 出入库弹窗 =====
function showInOut(itemId, defaultType) {
  const item = DB.getItem(itemId);
  if (!item) return;
  // 构建物资选择列表（供新增出入库用）
  const allItems = DB.getItems();
  const itemOpts = allItems.map(i =>
    `<option value="${i.id}" ${i.id === itemId ? 'selected' : ''}>${escHtml(i.name)} (${DB.getWarehouseName(i.warehouseId)})</option>`
  ).join('');
  openModal(`
    <div class="modal">
      <div class="modal-header">
        ${defaultType === 'in' ? '📥 入库操作' : '📤 出库操作'}
        <button class="close-btn" onclick="closeModal()">✕</button>
      </div>
      <div class="modal-body">
        <div class="info-bar">ℹ️ 当前物资：<strong>${escHtml(item.name)}</strong> · 库存 <strong>${fmt(item.qty)} ${escHtml(item.unit)}</strong></div>
        <div class="form-grid">
          <div class="form-group">
            <label>操作类型 <span class="required">*</span></label>
            <select class="form-control" id="tx-type">
              <option value="in" ${defaultType === 'in' ? 'selected' : ''}>📥 入库</option>
              <option value="out" ${defaultType === 'out' ? 'selected' : ''}>📤 出库</option>
            </select>
          </div>
          <div class="form-group">
            <label>数量 <span class="required">*</span></label>
            <input class="form-control" id="tx-qty" type="number" min="1" placeholder="请输入数量">
          </div>
          <div class="form-group">
            <label>操作人 <span class="required">*</span></label>
            <input class="form-control" id="tx-op" placeholder="请输入姓名">
          </div>
          <div class="form-group">
            <label>日期</label>
            <input class="form-control" id="tx-date" type="date" value="${new Date().toISOString().slice(0,10)}">
          </div>
          <div class="form-group">
            <label>原因 <span class="required">*</span></label>
            <input class="form-control" id="tx-reason" placeholder="如：采购入库、应急调拨、演练使用…">
          </div>
          <div class="form-group">
            <label>备注</label>
            <input class="form-control" id="tx-remark" placeholder="选填">
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="saveTx(${itemId})">确认提交</button>
      </div>
    </div>`);
}
function showTxAdd() {
  const allItems = DB.getItems();
  const itemOpts = allItems.map(i =>
    `<option value="${i.id}">${escHtml(i.name)} (${DB.getWarehouseName(i.warehouseId)})</option>`
  ).join('');
  openModal(`
    <div class="modal">
      <div class="modal-header">➕ 新增出入库记录<button class="close-btn" onclick="closeModal()">✕</button></div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="form-group full">
            <label>物资 <span class="required">*</span></label>
            <select class="form-control" id="tx-item">${itemOpts}</select>
          </div>
          <div class="form-group">
            <label>操作类型 <span class="required">*</span></label>
            <select class="form-control" id="tx-type">
              <option value="in">📥 入库</option>
              <option value="out">📤 出库</option>
            </select>
          </div>
          <div class="form-group">
            <label>数量 <span class="required">*</span></label>
            <input class="form-control" id="tx-qty" type="number" min="1" placeholder="请输入数量">
          </div>
          <div class="form-group">
            <label>操作人 <span class="required">*</span></label>
            <input class="form-control" id="tx-op" placeholder="请输入姓名">
          </div>
          <div class="form-group">
            <label>日期</label>
            <input class="form-control" id="tx-date" type="date" value="${new Date().toISOString().slice(0,10)}">
          </div>
          <div class="form-group">
            <label>原因 <span class="required">*</span></label>
            <input class="form-control" id="tx-reason" placeholder="如：采购入库、应急调拨、演练使用…">
          </div>
          <div class="form-group">
            <label>备注</label>
            <input class="form-control" id="tx-remark" placeholder="选填">
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="saveTxFree()">确认提交</button>
      </div>
    </div>`);
}
function saveTx(itemId) {
  const type   = document.getElementById('tx-type').value;
  const qty    = parseInt(document.getElementById('tx-qty').value) || 0;
  const op     = document.getElementById('tx-op').value.trim();
  const date   = document.getElementById('tx-date').value;
  const reason = document.getElementById('tx-reason').value.trim();
  const remark = document.getElementById('tx-remark').value.trim();
  if (!qty || qty <= 0) { toast('请填写有效数量', 'error'); return; }
  if (!op)              { toast('请填写操作人', 'error'); return; }
  if (!reason)          { toast('请填写原因', 'error'); return; }
  const item = DB.getItem(itemId);
  if (type === 'out' && item && qty > item.qty) {
    toast(`出库数量 ${qty} 超过库存 ${item.qty}`, 'error'); return;
  }
  DB.addTransaction({ itemId, type, qty, operator: op, date, reason, remark });
  toast(type === 'in' ? '入库成功' : '出库成功', 'success');
  closeModal();
  render();
}
function saveTxFree() {
  const itemId = parseInt(document.getElementById('tx-item').value);
  const type   = document.getElementById('tx-type').value;
  const qty    = parseInt(document.getElementById('tx-qty').value) || 0;
  const op     = document.getElementById('tx-op').value.trim();
  const date   = document.getElementById('tx-date').value;
  const reason = document.getElementById('tx-reason').value.trim();
  const remark = document.getElementById('tx-remark').value.trim();
  if (!itemId)          { toast('请选择物资', 'error'); return; }
  if (!qty || qty <= 0) { toast('请填写有效数量', 'error'); return; }
  if (!op)              { toast('请填写操作人', 'error'); return; }
  if (!reason)          { toast('请填写原因', 'error'); return; }
  const item = DB.getItem(itemId);
  if (type === 'out' && item && qty > item.qty) {
    toast(`出库数量 ${qty} 超过库存 ${item.qty}`, 'error'); return;
  }
  DB.addTransaction({ itemId, type, qty, operator: op, date, reason, remark });
  toast(type === 'in' ? '入库成功' : '出库成功', 'success');
  closeModal();
  render();
}

// ===== bindEvents =====
function bindEvents() {
  // 键盘 ESC 关闭弹窗
  document.onkeydown = (e) => { if (e.key === 'Escape') closeModal(); };
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', () => {
  render();
});
