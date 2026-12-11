/* DEMO CRM v1.9.0
   Static SPA for GitHub Pages + Supabase.
   Security rule: never place service_role key, database password, or private token in this file.
*/
(() => {
  'use strict';

  const APP_VERSION = '1.10.2';
  const APP_CONFIG = {
    SUPABASE_URL: 'https://hacmassihdqlgkmwoivs.supabase.co',
    SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhhY21hc3NpaGRxbGdrbXdvaXZzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxMjk1ODgsImV4cCI6MjA5NDcwNTU4OH0.TgkJCHaRndMDZY2SANXCjFLdMkHUd_bxJOb0K9Znpa8',
    APPS_SCRIPT_URL: ''
  };

  const BRAND_LOGO_DATA_URI = 'data:image/png;base64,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';

  const AUTH_TIMEOUT_MS = 12000;
  const DATA_TIMEOUT_MS = 60000;
  const FOREGROUND_REFRESH_COOLDOWN_MS = 30000;
  const DATA_PAGE_SIZE = 500;
  const DATA_MAX_ROWS_PER_TABLE = 50000;

  const STATUS = Object.freeze({
    PENDING: 'รอดำเนินการ',
    ACTIVE: 'เปิดใช้งาน',
    EXPIRED: 'หมดอายุ',
    CLOSED: 'ปิดรายการ',
    CUSTOMER: 'เป็นลูกค้าแล้ว'
  });

  const FINAL_STATUSES = new Set([STATUS.CLOSED, STATUS.CUSTOMER]);
  const DEFAULT_LOG_TYPE = 'หมายเหตุทั่วไป';
  const DEMO_DRAFT_PREFIX = 'demo-crm:v1.1.0:demo-draft:';
  const BRAND_LOGO_CACHE_KEY = 'demo-crm:brand-logo-data-uri';
  const PROFILE_AVATAR_MAX_BYTES = 300 * 1024;
  const DASHBOARD_TABLE_PAGE_SIZE = 10;
  const DEMO_LIST_PAGE_SIZE = 20;
  const REPORT_PAGE_SIZE = 20;

  const State = {
    sb: null,
    session: null,
    profile: null,
    currentRoute: '#dashboard',
    authReady: false,
    bootError: '',
    dataError: '',
    loading: false,
    loadingMessage: '',
    dataLoaded: false,
    pendingChristmasAnnouncement: false,
    loadSeq: 0,
    lastForegroundRefreshAt: 0,
    sidebarCollapsed: localStorage.getItem('demo-crm:sidebar-collapsed') === 'true',
    notificationsOpen: false,
    notificationFilter: 'all',
    notificationStates: [],
    profiles: [],
    responsiblePeople: [],
    companies: [],
    rounds: [],
    accounts: [],
    modules: [],
    demoStatuses: [],
    roundModules: [],
    activityLogs: [],
    emailLogs: [],
    emailTemplates: [],
    settings: {},
    filters: {
      search: '',
      status: '',
      responsible: '',
      module: '',
      sort: 'updated_desc',
      nearOnly: false,
      attention: ''
    },
    dashboardRange: defaultMonthRange(),
    dashboardPages: {
      near7: 1,
      expired: 1,
      latest: 1,
      customers: 1
    },
    demoPage: 1,
    demoView: 'table',
    demoCalendarMonth: currentMonthKey(),
    demoGridRows: [],
    demoGridApi: null,
    agGridLoadRequested: false,
    reportPage: 1,
    reportSearch: '',
    adminTab: 'users',
    searchRenderTimer: null,
    reportRenderTimer: null,
    pendingActions: new Set(),
    sensitiveAccountsByRound: new Map(),
    sensitiveAccountsLoading: new Set(),
    sensitiveAccountsPromises: new Map(),
    dataRevision: 0,
    demoRowsCache: null,
    latestDemoRowsCache: null,
    demoGridColumnState: null,
    demoGridFilterModel: null,
    modalReturnFocus: null,
    confirmResolver: null
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  let accessibleControlSequence = 0;

  document.addEventListener('DOMContentLoaded', boot);
  window.addEventListener('hashchange', () => {
    State.currentRoute = location.hash || '#dashboard';
    State.notificationsOpen = false;
    render();
  });

  function boot() {
    setupGlobalEvents();
    setupLifecycleRefresh();
    State.currentRoute = location.hash || '#dashboard';

    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      State.authReady = true;
      State.bootError = 'โหลด Supabase client ไม่สำเร็จ กรุณาตรวจสอบว่าโฟลเดอร์ vendor ถูกอัปโหลดครบ แล้วเปิดใหม่อีกครั้ง';
      render();
      return;
    }

    if (needsConfig()) {
      State.authReady = true;
      render();
      return;
    }

    State.sb = window.supabase.createClient(APP_CONFIG.SUPABASE_URL, APP_CONFIG.SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });

    State.sb.auth.onAuthStateChange((_event, session) => {
      hydrateSession(session, `auth:${_event}`).catch((error) => {
        State.dataError = `โหลด session ไม่สำเร็จ: ${safeError(error)}`;
        State.loading = false;
        render();
      });
    });

    initSession();
    render();
  }

  async function initSession() {
    try {
      State.loading = true;
      State.loadingMessage = 'กำลังตรวจสอบ session...';
      render();

      const { data, error } = await withTimeout(
        State.sb.auth.getSession(),
        AUTH_TIMEOUT_MS,
        'ตรวจสอบ session นานเกินไป'
      );
      if (error) throw error;
      await hydrateSession(data.session, 'initial');
    } catch (error) {
      State.authReady = true;
      State.session = null;
      State.profile = null;
      State.dataLoaded = false;
      State.loading = false;
      State.bootError = `เริ่มระบบไม่สำเร็จ: ${safeError(error)}`;
      render();
    }
  }

  async function hydrateSession(session, reason = 'unknown') {
    const seq = ++State.loadSeq;
    State.session = session || null;
    State.authReady = true;
    State.bootError = '';
    State.dataError = '';
    State.currentRoute = location.hash || '#dashboard';

    if (!State.session) {
      State.profile = null;
      State.dataLoaded = false;
      State.sensitiveAccountsByRound.clear();
      State.sensitiveAccountsLoading.clear();
      State.sensitiveAccountsPromises.clear();
      State.demoRowsCache = null;
      State.latestDemoRowsCache = null;
      State.loading = false;
      State.loadingMessage = '';
      render();
      return;
    }

    State.loading = true;
    State.loadingMessage = reason === 'initial' ? 'กำลังโหลดข้อมูลผู้ใช้...' : 'กำลังรีเฟรชข้อมูล...';
    render();

    try {
      await loadProfile(seq);
      if (seq !== State.loadSeq) return;

      State.loadingMessage = 'กำลังโหลดข้อมูลระบบ...';
      render();

      await loadAllData(false, seq);
      if (seq !== State.loadSeq) return;
    } catch (error) {
      if (seq !== State.loadSeq) return;
      State.dataError = safeError(error);
      State.dataLoaded = false;
    } finally {
      if (seq === State.loadSeq) {
        State.loading = false;
        State.loadingMessage = '';
        render();
        showPendingChristmasAnnouncement();
      }
    }
  }

  function setupLifecycleRefresh() {
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) {
        refreshAfterForeground('pageshow');
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        refreshAfterForeground('visibilitychange');
      }
    });

    window.addEventListener('online', () => {
      refreshAfterForeground('online');
    });
  }

  async function refreshAfterForeground(reason) {
    if (!State.authReady || !State.sb || needsConfig()) return;
    if (document.visibilityState && document.visibilityState !== 'visible') return;

    const now = Date.now();
    if (now - State.lastForegroundRefreshAt < FOREGROUND_REFRESH_COOLDOWN_MS) return;
    State.lastForegroundRefreshAt = now;

    try {
      const { data, error } = await withTimeout(
        State.sb.auth.getSession(),
        AUTH_TIMEOUT_MS,
        'รีเฟรช session นานเกินไป'
      );
      if (error) throw error;

      if (!data.session) {
        await hydrateSession(null, reason);
        return;
      }

      if (!State.session || !State.dataLoaded || State.dataError) {
        await hydrateSession(data.session, reason);
        return;
      }

      State.session = data.session;
      await loadAllData(false);
      render();
    } catch (error) {
      State.dataError = `รีเฟรชข้อมูลหลังกลับมาที่แท็บไม่สำเร็จ: ${safeError(error)}`;
      State.loading = false;
      render();
    }
  }

  async function refreshCurrentSession(showToast = false) {
    if (!State.sb || needsConfig()) {
      render();
      return;
    }

    State.loading = true;
    State.loadingMessage = 'กำลังรีเฟรชข้อมูล...';
    render();

    try {
      const { data, error } = await withTimeout(
        State.sb.auth.getSession(),
        AUTH_TIMEOUT_MS,
        'รีเฟรช session นานเกินไป'
      );
      if (error) throw error;

      await hydrateSession(data.session, showToast ? 'manual-reload' : 'refresh');
      if (showToast && data.session && !State.dataError) toast('โหลดข้อมูลล่าสุดแล้ว', 'success');
    } catch (error) {
      State.dataError = `รีเฟรชข้อมูลไม่สำเร็จ: ${safeError(error)}`;
      State.loading = false;
      render();
    }
  }

  function setupGlobalEvents() {
    document.addEventListener('submit', handleSubmit);
    setupDemoActionMenus();
    document.addEventListener('click', handleClick);
    document.addEventListener('change', handleChange);
    document.addEventListener('input', handleInput);
    document.addEventListener('keydown', handleKeyDown);
  }

  async function handleSubmit(event) {
    const form = event.target;
    if (!form.matches('form[data-action]')) return;
    event.preventDefault();

    const action = form.dataset.action;
    const submitter = event.submitter || form.querySelector('[type="submit"]');

    try {
      await withButtonLoading(submitter, async () => {
        switch (action) {
          case 'login':
            await login(form);
            break;
          case 'demo-save':
            await saveDemoForm(form);
            break;
          case 'activity-add':
            await addActivityLog(form);
            break;
          case 'log-edit-save':
            await saveLogEdit(form);
            break;
          case 'admin-responsible-save':
            await saveResponsiblePerson(form);
            break;
          case 'admin-module-save':
            await saveModule(form);
            break;
          case 'admin-status-save':
            await saveDemoStatus(form);
            break;
          case 'admin-template-save':
            await saveEmailTemplate(form);
            break;
          case 'admin-setting-save':
            await saveSettings(form);
            break;
          case 'admin-brand-save':
            await saveBrandSettings(form);
            break;
          case 'admin-profile-save':
            await saveProfileAdmin(form);
            break;
          default:
            toast('ไม่รู้จักการทำงานนี้', 'error');
        }
      });
    } catch (error) {
      toast(safeError(error), 'error');
      console.error(error);
    }
  }

  async function handleClick(event) {
    const target = event.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;
    if (target.tagName !== 'FORM') event.preventDefault();

    try {
      switch (action) {
      case 'logout':
        await State.sb.auth.signOut();
        break;
      case 'reload':
        await withButtonLoading(target, async () => {
          await refreshCurrentSession(true);
        });
        break;
      case 'retry-boot':
        State.bootError = '';
        initSession();
        render();
        break;
      case 'sidebar-toggle':
        State.sidebarCollapsed = !State.sidebarCollapsed;
        localStorage.setItem('demo-crm:sidebar-collapsed', String(State.sidebarCollapsed));
        render();
        break;
      case 'notification-toggle':
        State.notificationsOpen = !State.notificationsOpen;
        render();
        break;
      case 'notification-close':
        State.notificationsOpen = false;
        render();
        break;
      case 'notification-tab':
        State.notificationFilter = target.dataset.kind || 'all';
        render();
        break;
      case 'notification-dismiss':
        await withButtonLoading(target, async () => {
          await dismissNotification(target.dataset.key || '');
        });
        break;
      case 'notification-clear-all':
        await withButtonLoading(target, async () => {
          await dismissVisibleNotifications(target.dataset.kind || 'all');
        });
        break;
      case 'notification-mark-all-read':
        await withButtonLoading(target, async () => {
          await markCurrentNotificationsRead();
          render();
        });
        break;
      case 'notification-filter':
        applyNotificationFilter(target.dataset.kind || 'all');
        break;
      case 'brand-logo-reset':
        await withButtonLoading(target, async () => {
          await resetBrandLogo();
        });
        break;
      case 'profile-avatar-clear':
        clearProfileAvatar(target);
        break;
      case 'modal-close':
        if (State.confirmResolver) { State.confirmResolver(false); State.confirmResolver = null; }
        closeModal();
        break;
      case 'confirm-resolve':
        if (State.confirmResolver) { State.confirmResolver(target.dataset.value === 'true'); State.confirmResolver = null; }
        closeModal();
        break;
      case 'account-add':
        addAccountRow();
        saveDemoDraftFromElement(target);
        break;
      case 'account-remove':
        target.closest('[data-account-row]')?.remove();
        saveDemoDraftFromElement(target);
        break;
      case 'password-toggle':
        togglePassword(target);
        break;
      case 'login-password-toggle':
        toggleLoginPassword(target);
        break;
      case 'copy':
        await copyText(target.dataset.copy || '');
        break;
      case 'demo-view':
        State.demoView = target.dataset.view === 'calendar' ? 'calendar' : 'table';
        State.demoPage = 1;
        render();
        break;
      case 'calendar-month':
        State.demoCalendarMonth = target.dataset.month || currentMonthKey();
        render();
        break;
      case 'demo-close':
        await withButtonLoading(target, async () => {
          await closeDemoRound(target.dataset.id);
        });
        break;
      case 'demo-delete':
        await withButtonLoading(target, async () => {
          await hardDeleteDemo(target.dataset.id);
        });
        break;
      case 'email-preview':
        await withButtonLoading(target, async () => {
          await ensureSensitiveAccounts(target.dataset.id);
          openEmailPreview(target.dataset.id, target.dataset.type || 'first_demo_email');
        });
        break;
      case 'email-send':
        await withButtonLoading(target, async () => {
          await sendPreviewEmail(target.dataset.id, target.dataset.type || 'first_demo_email');
        });
        break;
      case 'log-edit':
        await withButtonLoading(target, async () => {
          await editLog(target.dataset.id);
        });
        break;
      case 'log-delete':
        await withButtonLoading(target, async () => {
          await deleteLog(target.dataset.id);
        });
        break;
      case 'report-export':
        await withButtonLoading(target, () => exportDemoRows());
        break;
      case 'company-report-export':
        await withButtonLoading(target, () => exportCompanyReportRows());
        break;
      case 'export-current':
      case 'export-all':
        await withButtonLoading(target, () => exportDemoRows(action === 'export-all'));
        break;
      case 'admin-tab':
        State.adminTab = target.dataset.tab || 'users';
        render();
        break;
      case 'admin-responsible-toggle':
        await withButtonLoading(target, async () => {
          await toggleResponsiblePerson(target.dataset.id, target.dataset.active === 'true');
        });
        break;
      case 'admin-responsible-delete':
        await withButtonLoading(target, async () => {
          await deleteResponsiblePerson(target.dataset.id);
        });
        break;
      case 'admin-module-toggle':
        await withButtonLoading(target, async () => {
          await toggleModule(target.dataset.id, target.dataset.active === 'true');
        });
        break;
      case 'admin-module-delete':
        await withButtonLoading(target, async () => {
          await deleteModule(target.dataset.id);
        });
        break;
      case 'admin-status-delete':
        await withButtonLoading(target, async () => {
          await deleteDemoStatus(target.dataset.id);
        });
        break;
      case 'dashboard-status-filter':
        State.filters = { search: '', status: target.dataset.statusId || '', responsible: '', module: '', sort: 'updated_desc', nearOnly: false, attention: '' };
        State.demoPage = 1;
        location.hash = '#demos';
        break;
      case 'dashboard-attention-filter':
        State.filters = { search: '', status: '', responsible: '', module: '', sort: 'updated_desc', nearOnly: false, attention: target.dataset.attention || '' };
        State.demoPage = 1;
        location.hash = '#demos';
        break;
      case 'dashboard-range-reset':
        State.dashboardRange = defaultMonthRange();
        resetDashboardPages();
        render();
        break;
      case 'demo-filter-reset':
        State.filters = {
          search: '',
          status: '',
          responsible: '',
          module: '',
          sort: 'updated_desc',
          nearOnly: false,
          attention: ''
        };
        State.demoPage = 1;
        render();
        break;
      case 'admin-template-reset':
        await withButtonLoading(target, async () => {
          await resetTemplate(target.dataset.key);
        });
        break;
      case 'reminder-review':
        openReminderReview();
        break;
      case 'run-reminder-check':
        await withButtonLoading(target, async () => {
          await queueReminderEmails();
        });
        break;
      case 'draft-clear':
        clearDemoDraft(target.dataset.draftKey || '');
        render();
        toast('ล้างข้อมูลร่างแล้ว', 'success');
        break;
      case 'page-change':
        changePage(target);
        break;
      case 'print':
        window.print();
        break;
      case 'chip-remove':
        removeChip(target);
        saveDemoDraftFromElement(target);
        break;
        default:
          break;
      }
    } catch (error) {
      toast(safeError(error), 'error');
    }
  }

  async function handleChange(event) {
    const target = event.target;

    if (target.matches('[data-logo-input]')) {
      await previewLogoUpload(target);
      return;
    }

    if (target.matches('[data-avatar-input]')) {
      await previewProfileAvatarUpload(target);
      return;
    }

    if (target.matches('[data-filter]')) {
      const key = target.dataset.filter;
      if (key === 'nearOnly') {
        State.filters[key] = target.checked;
      } else {
        State.filters[key] = target.value;
      }
      State.demoPage = 1;
      render();
      return;
    }

    if (target.matches('[data-dashboard-range]')) {
      const key = target.dataset.dashboardRange;
      const previous = State.dashboardRange[key];
      const nextRange = { ...State.dashboardRange, [key]: target.value };
      if (nextRange.start && nextRange.end && nextRange.start > nextRange.end) {
        target.value = previous;
        toast('วันที่เริ่มต้องไม่หลังวันที่สิ้นสุด', 'warning');
        return;
      }
      State.dashboardRange = nextRange;
      resetDashboardPages();
      render();
      return;
    }

    if (target.matches('[data-final-status-date]')) {
      const form = target.closest('form');
      if (form && isFinalStatusValue(target.value)) {
        const endDate = form.querySelector('[name="end_date"]');
        if (endDate) {
          endDate.value = todayISO();
          endDate.readOnly = true;
        }
      } else if (form) {
        const endDate = form.querySelector('[name="end_date"]');
        if (endDate) endDate.readOnly = false;
      }
    }

    saveDemoDraftFromElement(target);
  }

  function handleInput(event) {
    const target = event.target;
    if (target.matches('[data-filter="search"]')) {
      State.filters.search = target.value;
      State.demoPage = 1;
      scheduleFocusedSearchRender('demo');
      return;
    }

    if (target.matches('[data-report-search]')) {
      State.reportSearch = target.value;
      State.reportPage = 1;
      scheduleFocusedSearchRender('report');
      return;
    }

    saveDemoDraftFromElement(target);
  }

  function scheduleFocusedSearchRender(type) {
    const isReport = type === 'report';
    const selector = isReport ? '[data-report-search]' : '[data-filter="search"]';
    const timerKey = isReport ? 'reportRenderTimer' : 'searchRenderTimer';
    const active = document.activeElement;
    const selectionStart = active && typeof active.selectionStart === 'number' ? active.selectionStart : null;
    const selectionEnd = active && typeof active.selectionEnd === 'number' ? active.selectionEnd : selectionStart;

    window.clearTimeout(State[timerKey]);
    State[timerKey] = window.setTimeout(() => {
      render();
      const input = $(selector);
      if (!input) return;
      input.focus({ preventScroll: true });
      if (selectionStart !== null) {
        const max = String(input.value || '').length;
        const start = Math.min(selectionStart, max);
        const end = Math.min(selectionEnd ?? start, max);
        try {
          input.setSelectionRange(start, end);
        } catch {
          // ignore unsupported input types
        }
      }
    }, 180);
  }

  function handleKeyDown(event) {
    const modal = document.querySelector('#modal-root [role="dialog"]');
    if (modal) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key === 'Tab') {
        const focusable = $$('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', modal)
          .filter((element) => !element.hidden && element.offsetParent !== null);
        if (focusable.length) {
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    }

    const input = event.target.closest('[data-chip-input]');
    if (!input) return;

    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      addChipFromInput(input);
      saveDemoDraftFromElement(input);
    }

    if (event.key === 'Backspace' && !input.value.trim()) {
      const wrapper = input.closest('[data-chip-name]');
      const chips = $$('.chip', wrapper);
      chips[chips.length - 1]?.querySelector('[data-action="chip-remove"]')?.click();
      saveDemoDraftFromElement(input);
    }
  }

  async function withButtonLoading(button, fn) {
    if (!button) return fn();
    if (button.disabled) return undefined;

    const form = button.form || button.closest('form');
    const actionName = button.dataset.action || form?.dataset.action || 'action';
    const targetId = button.dataset.id || form?.dataset.editId || form?.dataset.renewFromId || form?.id || '';
    const actionKey = `${actionName}:${targetId}`;
    if (State.pendingActions.has(actionKey)) {
      toast('รายการนี้กำลังดำเนินการอยู่ กรุณารอสักครู่', 'warning');
      return undefined;
    }

    const original = button.innerHTML;
    State.pendingActions.add(actionKey);
    button.disabled = true;
    button.innerHTML = 'กำลังดำเนินการ...';
    try {
      return await fn();
    } finally {
      State.pendingActions.delete(actionKey);
      button.disabled = false;
      button.innerHTML = original;
    }
  }

  function needsConfig() {
    return APP_CONFIG.SUPABASE_URL.includes('YOUR_PROJECT_ID') || APP_CONFIG.SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON');
  }

  async function login(form) {
    if (needsConfig()) {
      toast('กรุณาตั้งค่า SUPABASE_URL และ SUPABASE_ANON_KEY ใน script.js ก่อน', 'error');
      return;
    }

    const email = form.email.value.trim();
    const password = form.password.value;
    if (!email || !password) {
      toast('กรุณากรอก email และ password', 'warning');
      return;
    }

    State.pendingChristmasAnnouncement = true;
    try {
      const { error } = await State.sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
    } catch (error) {
      State.pendingChristmasAnnouncement = false;
      throw error;
    }
    location.hash = '#dashboard';
    showPendingChristmasAnnouncement();
  }

  function showPendingChristmasAnnouncement() {
    if (!State.pendingChristmasAnnouncement || State.loading || !State.session || !State.profile) return;
    State.pendingChristmasAnnouncement = false;
    // Midnight at the start of 26 December 2026 in Bangkok (UTC+7).
    if (Date.now() >= Date.parse('2026-12-25T17:00:00Z')) return;
    showModal(`
      <header class="christmas-announcement-header"><strong>สุขสันต์วันคริสต์มาส</strong><button type="button" class="christmas-announcement-close" data-action="modal-close" aria-label="ปิดประกาศ">×</button></header>
      <main class="christmas-announcement">
        <div class="christmas-announcement-art" role="img" aria-label="ภาพโต๊ะทำงานและของขวัญในบรรยากาศคริสต์มาส"></div>
        <div class="christmas-announcement-copy"><span class="christmas-announcement-eyebrow">MERRY CHRISTMAS</span><h2>ส่งความสุขในเทศกาลคริสต์มาส</h2><p>ยินดีต้อนรับสู่ DEMO CRM ในบรรยากาศคริสต์มาส ขอให้ทุกวันของคุณเต็มไปด้วยความสุขและรอยยิ้ม</p><button type="button" class="btn primary" data-action="modal-close">เริ่มใช้งาน</button></div>
      </main>`);
    $('#modal-root .modal')?.classList.add('christmas-announcement-modal');
  }

  async function loadProfile(seq = State.loadSeq) {
    if (!State.session?.user) {
      State.profile = null;
      return;
    }

    const user = State.session.user;
    const { data, error } = await withTimeout(
      State.sb
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle(),
      DATA_TIMEOUT_MS,
      'โหลด profile นานเกินไป'
    );

    if (seq !== State.loadSeq) return;
    if (error) throw error;

    if (!data) {
      throw new Error('ยังไม่มีโปรไฟล์ผู้ใช้งาน กรุณาให้ผู้ดูแลระบบเพิ่มบัญชีนี้ก่อน');
    }
    State.profile = data;

    if (!State.profile.is_active) {
      toast('บัญชีนี้ถูกปิดใช้งาน กรุณาติดต่อผู้ดูแลระบบ', 'error');
      await State.sb.auth.signOut();
      throw new Error('บัญชีนี้ถูกปิดใช้งาน กรุณาติดต่อผู้ดูแลระบบ');
    }
  }

  async function fetchAllPages(buildQuery, label, maxRows = DATA_MAX_ROWS_PER_TABLE) {
    const rows = [];
    let offset = 0;

    while (offset < maxRows) {
      const { data, error } = await buildQuery(offset, offset + DATA_PAGE_SIZE - 1);
      if (error) throw new Error(`${label}: ${safeError(error)}`);

      const page = data || [];
      if (!page.length) break;
      rows.push(...page);
      offset += page.length;
    }

    if (rows.length >= maxRows) {
      throw new Error(`${label} มีข้อมูลเกิน ${maxRows.toLocaleString('th-TH')} รายการ กรุณาเพิ่ม server-side pagination ก่อนใช้งานต่อ`);
    }

    return { data: rows, error: null };
  }

  function mergeSensitiveAccounts(publicAccounts) {
    return (publicAccounts || []).map((account) => {
      const sensitive = State.sensitiveAccountsByRound.get(account.demo_round_id)
        ?.find((item) => item.id === account.id);
      return sensitive ? { ...account, password: sensitive.password || '' } : account;
    });
  }

  async function loadAllData(showToast = false, seq = State.loadSeq) {
    if (!State.session) return;

    const hadData = State.dataLoaded;
    State.loading = true;
    State.loadingMessage = State.loadingMessage || 'กำลังโหลดข้อมูลระบบ...';
    State.dataError = '';
    if (showToast) render();

    try {
      const responses = await withTimeout(
        Promise.all([
          fetchAllPages((from, to) => State.sb.from('profiles').select('*').order('full_name').range(from, to), 'profiles'),
          fetchAllPages((from, to) => State.sb.from('responsible_people').select('*').order('name').range(from, to), 'responsible_people'),
          fetchAllPages((from, to) => State.sb.from('companies').select('*').is('deleted_at', null).order('updated_at', { ascending: false }).range(from, to), 'companies'),
          fetchAllPages((from, to) => State.sb.from('demo_rounds').select('*').is('deleted_at', null).order('updated_at', { ascending: false }).range(from, to), 'demo_rounds'),
          fetchAllPages((from, to) => State.sb.from('demo_accounts').select('id,demo_round_id,login_email,note,created_at').order('created_at', { ascending: true }).range(from, to), 'demo_accounts'),
          fetchAllPages((from, to) => State.sb.from('modules').select('*').order('sort_order', { ascending: true }).order('name').range(from, to), 'modules'),
          fetchAllPages((from, to) => State.sb.from('demo_statuses').select('*').order('sort_order', { ascending: true }).order('name').range(from, to), 'demo_statuses'),
          fetchAllPages((from, to) => State.sb.from('demo_round_modules').select('*').range(from, to), 'demo_round_modules'),
          fetchAllPages((from, to) => State.sb.from('activity_logs').select('*').is('deleted_at', null).order('created_at', { ascending: false }).range(from, to), 'activity_logs'),
          fetchAllPages((from, to) => State.sb.from('email_logs').select('id,demo_round_id,email_type,subject,sent_status,sent_at,error_message,created_at,idempotency_key').order('created_at', { ascending: false }).range(from, to), 'email_logs', 5000),
          fetchAllPages((from, to) => State.sb.from('email_templates').select('*').eq('is_active', true).order('template_key').range(from, to), 'email_templates'),
          fetchAllPages((from, to) => State.sb.from('settings').select('*').range(from, to), 'settings'),
          fetchAllPages((from, to) => State.sb.from('notification_states').select('*').eq('user_id', State.session.user.id).range(from, to), 'notification_states')
        ]),
        DATA_TIMEOUT_MS,
        'โหลดข้อมูลหลักนานเกินไป กรุณากดรีเฟรช'
      );

      if (seq !== State.loadSeq) return;

      const [
        profiles,
        responsiblePeople,
        companies,
        rounds,
        accounts,
        modules,
        demoStatuses,
        roundModules,
        activityLogs,
        emailLogs,
        emailTemplates,
        settings,
        notificationStates
      ] = responses;

      const firstError = responses.find((res) => res.error)?.error;
      if (firstError) throw firstError;

      State.profiles = profiles.data || [];
      State.responsiblePeople = responsiblePeople.data || [];
      State.companies = companies.data || [];
      State.rounds = rounds.data || [];
      State.accounts = mergeSensitiveAccounts(accounts.data || []);
      State.modules = modules.data || [];
      State.demoStatuses = normalizeStatusMasters(demoStatuses.data || []);
      State.roundModules = roundModules.data || [];
      State.activityLogs = activityLogs.data || [];
      State.emailLogs = emailLogs.data || [];
      State.emailTemplates = emailTemplates.data || [];
      State.settings = Object.fromEntries((settings.data || []).map((row) => [row.key, row.value]));
      State.notificationStates = notificationStates.data || [];
      State.dataRevision += 1;
      State.demoRowsCache = null;
      State.latestDemoRowsCache = null;
      cacheBrandLogo(State.settings.brand_logo_data_uri);

      State.dataLoaded = true;
      State.dataError = '';
      if (showToast) toast('โหลดข้อมูลล่าสุดแล้ว', 'success');
    } catch (error) {
      if (seq !== State.loadSeq) return;
      State.dataLoaded = hadData;
      State.dataError = safeError(error);
      toast(`โหลดข้อมูลไม่สำเร็จ: ${State.dataError}`, 'error');
    } finally {
      if (seq === State.loadSeq) {
        State.loading = false;
        State.loadingMessage = '';
      }
    }
  }

  function render() {
    syncBrandAssets();
    const app = $('#app');
    if (!app) return;

    destroyDemoGrid();

    if (!State.authReady) {
      app.className = 'app-loading';
      app.setAttribute('aria-busy', 'true');
      app.innerHTML = renderBootLoading(State.loadingMessage || 'กำลังเริ่มระบบ...');
      bindAccessibleMarkup(app);
      return;
    }

    if (!State.session) {
      app.className = '';
      app.setAttribute('aria-busy', 'false');
      app.innerHTML = renderLogin();
      bindAccessibleMarkup(app);
      return;
    }

    const route = State.currentRoute || '#dashboard';
    app.className = '';
    app.setAttribute('aria-busy', State.loading ? 'true' : 'false');
    app.innerHTML = renderShell(route);
    bindAccessibleMarkup(app);
    hydrateDemoGrid();
    requestSensitiveAccountsForRoute(route);
  }

  function getSensitiveRoundIdFromRoute(route) {
    if (route.startsWith('#demos/edit/')) return route.replace('#demos/edit/', '');
    if (route.startsWith('#demos/new/renew/')) return route.replace('#demos/new/renew/', '');
    if (route.startsWith('#demos/') && route !== '#demos/new') return route.replace('#demos/', '');
    return '';
  }

  function requestSensitiveAccountsForRoute(route) {
    const roundId = getSensitiveRoundIdFromRoute(route);
    if (!roundId || State.sensitiveAccountsByRound.has(roundId) || State.sensitiveAccountsLoading.has(roundId)) return;

    ensureSensitiveAccounts(roundId)
      .then(() => {
        if (getSensitiveRoundIdFromRoute(State.currentRoute || '') === roundId) render();
      })
      .catch((error) => {
        toast(`โหลดข้อมูลบัญชีไม่สำเร็จ: ${safeError(error)}`, 'error');
      });
  }

  async function ensureSensitiveAccounts(roundId) {
    if (!roundId) throw new Error('ไม่พบรหัสรอบเดโม');
    if (State.sensitiveAccountsByRound.has(roundId)) {
      return State.sensitiveAccountsByRound.get(roundId);
    }
    if (State.sensitiveAccountsPromises.has(roundId)) {
      return State.sensitiveAccountsPromises.get(roundId);
    }

    const request = (async () => {
      const { data, error } = await State.sb.rpc('get_demo_accounts_sensitive', {
        p_round_id: roundId
      });
      if (error) {
        throw migrationAwareError(error, 'get_demo_accounts_sensitive');
      }

      const sensitiveRows = data || [];
      State.sensitiveAccountsByRound.set(roundId, sensitiveRows);
      const sensitiveById = new Map(sensitiveRows.map((item) => [item.id, item]));
      State.accounts = State.accounts.map((account) => {
        if (account.demo_round_id !== roundId) return account;
        const sensitive = sensitiveById.get(account.id);
        return sensitive ? { ...account, password: sensitive.password || '' } : account;
      });
      State.dataRevision += 1;
      State.demoRowsCache = null;
      State.latestDemoRowsCache = null;
      return sensitiveRows;
    })();

    State.sensitiveAccountsPromises.set(roundId, request);
    State.sensitiveAccountsLoading.add(roundId);
    try {
      return await request;
    } finally {
      State.sensitiveAccountsLoading.delete(roundId);
      State.sensitiveAccountsPromises.delete(roundId);
    }
  }

  function renderBootLoading(message) {
    return `
      <div class="loading-card" role="status" aria-live="polite">
        <div class="spinner" aria-hidden="true"></div>
        <p>${escapeHTML(message)}</p>
      </div>
    `;
  }

  function renderLogin() {
    const logoSrc = getBrandLogoDataUri();

    return `
      <main class="auth-page auth-split-page">
        <section class="auth-hero" aria-label="ข้อมูลระบบ DEMO CRM">
          <div class="auth-hero-overlay"></div>
          <div class="auth-hero-content">
            <div class="auth-hero-kicker">CUSTOMER SUPPORT WORKSPACE</div>
            <h1>จัดการ DEMO<br><span>ครบในที่เดียว</span></h1>
            <p>
              DEMO CRM ช่วยทีม CS ติดตามบริษัทที่ขอทดลองใช้งาน ต่ออายุเดโม
              บันทึกความคืบหน้า และจัดการอีเมลได้เป็นระบบ
            </p>
            <div class="auth-hero-points">
              <span>Demo Timeline</span>
              <span>Reminder</span>
              <span>Report</span>
            </div>
          </div>
          <div class="auth-hero-footer">
            <span>DEMO CRM</span>
            <span>Powered by Supabase + GitHub Pages</span>
          </div>
        </section>

        <section class="auth-panel">
          <div class="auth-card login-card">
            <div class="login-card-hero">
              <img class="login-logo" src="${logoSrc}" alt="DEMO CRM">
              <div>
                <strong>DEMO CRM</strong>
                <span>Demo Access Management</span>
              </div>
            </div>
            <div class="login-lock" aria-hidden="true">🔒</div>
            <div class="login-title">
              <h1>เข้าสู่ระบบ DEMO CRM</h1>
              <p>ระบบจัดการเดโมสำหรับทีม Customer Support</p>
            </div>

            ${needsConfig() ? `
              <div class="config-warning">
                ยังไม่ได้ตั้งค่า Supabase ใน <strong>script.js</strong>
              </div>
            ` : ''}
            ${State.bootError ? `
              <div class="config-warning">
                ${escapeHTML(State.bootError)}
                <div style="margin-top:10px">
                  <button class="btn small ghost" type="button" data-action="retry-boot">ลองใหม่</button>
                </div>
              </div>
            ` : ''}

            <form data-action="login" class="login-form">
              <div class="field login-field">
                <label for="login-email">อีเมล <span class="required">*</span></label>
                <div class="input-with-icon">
                  <span aria-hidden="true">✉</span>
                  <input id="login-email" class="input" type="email" name="email" autocomplete="email" placeholder="ระบุอีเมล" required>
                </div>
              </div>
              <div class="field login-field">
                <label for="login-password">รหัสผ่าน <span class="required">*</span></label>
                <div class="input-with-icon">
                  <span aria-hidden="true">🔒</span>
                  <input id="login-password" class="input" type="password" name="password" autocomplete="current-password" placeholder="ระบุรหัสผ่าน" required>
                  <button class="input-icon-button" type="button" data-action="login-password-toggle" aria-label="แสดงหรือซ่อนรหัสผ่าน">👁</button>
                </div>
              </div>
              <button class="btn primary login-submit" type="submit">เข้าสู่ระบบ</button>
            </form>
            <p class="login-note">ไม่มีระบบสมัครสมาชิก ผู้ใช้ต้องถูกสร้างโดยผู้ดูแลระบบเท่านั้น</p>
          </div>
        </section>
      </main>
    `;
  }

  function renderShell(route) {
    const profileName = displayName(State.profile);
    const isAdmin = userIsAdmin();
    const notifications = buildNotifications();
    const unreadNotificationCount = countUnreadNotifications(notifications);
    const logoSrc = getBrandLogoDataUri();

    return `
      <div class="app-layout">
        <header class="app-header">
          <div class="header-brand">
            <img class="brand-logo" src="${logoSrc}" alt="DEMO CRM">
            <div class="brand-stack">
              <strong>DEMO CRM</strong>
              <span>Customer Support Workspace</span>
            </div>
          </div>
          <nav class="top-nav" aria-label="เมนูหลัก">
            ${navLink('#dashboard', 'แดชบอร์ด', route)}
            ${navLink('#demos', 'รายการเดโม', route)}
            ${navLink('#demos/new', 'สร้างเดโม', route)}
            ${navLink('#reports', 'รายงาน', route)}
            ${isAdmin ? navLink('#admin', 'ตั้งค่าระบบ', route) : ''}
          </nav>
          <div class="header-tools">
            <div class="notification-wrap">
              <button class="icon-button notification-button ${State.notificationsOpen ? 'active' : ''}" type="button" data-action="notification-toggle" title="แจ้งเตือน" aria-label="แจ้งเตือน" aria-expanded="${State.notificationsOpen}" aria-controls="notification-panel">
                <span aria-hidden="true">🔔</span>
                ${unreadNotificationCount ? `<span class="notification-badge">${unreadNotificationCount > 99 ? '99+' : unreadNotificationCount}</span>` : ''}
              </button>
              ${State.notificationsOpen ? renderNotificationPanel(notifications) : ''}
            </div>
            <div class="profile-chip" title="${escapeAttr(State.profile?.email || '')}">
              ${renderProfileAvatar(State.profile, 'profile-avatar')}
              <span class="profile-text">
                <strong>${escapeHTML(profileName)}</strong>
                <small>${escapeHTML(roleLabel(State.profile?.role || ''))}</small>
              </span>
            </div>
            <button class="icon-button logout-button" type="button" data-action="logout" title="ออกจากระบบ" aria-label="ออกจากระบบ">↪</button>
          </div>
        </header>
        <main class="main app-main">
          ${renderLoadNotice()}
          ${renderRoute(route)}
        </main>
        <nav class="mobile-nav" aria-label="เมนูสำหรับมือถือ">
          ${mobileNavLink('#dashboard', '▦', 'หน้าหลัก', route)}
          ${mobileNavLink('#demos', '▤', 'เดโม', route)}
          ${mobileNavLink('#demos/new', '+', 'สร้าง', route)}
          ${mobileNavLink('#reports', '▧', 'รายงาน', route)}
          ${isAdmin ? mobileNavLink('#admin', '⚙', 'เพิ่มเติม', route) : ''}
        </nav>
      </div>
    `;
  }

  function navLink(hash, label, route) {
    const active = route === hash || (hash === '#demos' && route.startsWith('#demos/') && route !== '#demos/new');
    const icons = {
      '#dashboard': '▦',
      '#demos': '▤',
      '#demos/new': '+',
      '#reports': '▧',
      '#admin': '⚙'
    };
    return `<a href="${hash}" class="top-nav-link ${active ? 'active' : ''}" title="${escapeAttr(label)}" aria-label="${escapeAttr(label)}"><span>${escapeHTML(icons[hash] || '')}</span><span class="top-nav-label">${escapeHTML(label)}</span></a>`;
  }

  function mobileNavLink(hash, icon, label, route) {
    const active = route === hash || (hash === '#demos' && route.startsWith('#demos/') && route !== '#demos/new');
    return `<a href="${hash}" class="mobile-nav-link ${active ? 'active' : ''}"><span aria-hidden="true">${icon}</span><small>${escapeHTML(label)}</small></a>`;
  }


  function getProfileAvatarDataUri(profile) {
    const value = profile?.avatar_data_uri || '';
    return isValidLogoDataUri(value) ? value : '';
  }

  function renderProfileAvatar(profile, className = 'profile-avatar') {
    const avatar = getProfileAvatarDataUri(profile);
    const name = displayName(profile);
    if (avatar) {
      return `<img class="${escapeAttr(className)} has-image" src="${escapeAttr(avatar)}" alt="${escapeAttr(name)}">`;
    }
    return `<span class="${escapeAttr(className)}">${escapeHTML(initials(name))}</span>`;
  }

  async function previewProfileAvatarUpload(input) {
    const file = input.files?.[0];
    if (!file) return;

    const allowed = ['image/png', 'image/jpeg', 'image/webp'];
    if (!allowed.includes(file.type)) {
      input.value = '';
      toast('รองรับเฉพาะ PNG, JPG หรือ WebP', 'warning');
      return;
    }

    if (file.size > PROFILE_AVATAR_MAX_BYTES) {
      input.value = '';
      toast('รูปโปรไฟล์ต้องไม่เกิน 300KB', 'warning');
      return;
    }

    const dataUri = await readFileAsDataURL(file);
    const formId = input.getAttribute('form');
    const form = formId ? document.getElementById(formId) : input.closest('form');
    const hidden = form?.querySelector('[name="avatar_data_uri"]');
    const cell = input.closest('.avatar-admin-cell');
    const preview = cell?.querySelector('.admin-avatar-preview');
    const fileName = cell?.querySelector('[data-avatar-file-name]');

    if (hidden) hidden.value = dataUri;
    if (preview) {
      if (preview.tagName === 'IMG') {
        preview.src = dataUri;
      } else {
        const img = document.createElement('img');
        img.className = preview.className + ' has-image';
        img.alt = 'รูปโปรไฟล์';
        img.src = dataUri;
        preview.replaceWith(img);
      }
    }
    if (fileName) fileName.textContent = `${file.name} · ${(file.size / 1024).toFixed(1)} KB`;
  }

  function clearProfileAvatar(button) {
    const formId = button.dataset.formId;
    const form = formId ? document.getElementById(formId) : button.closest('form');
    const hidden = form?.querySelector('[name="avatar_data_uri"]');
    const cell = button.closest('.avatar-admin-cell');
    const preview = cell?.querySelector('.admin-avatar-preview');
    const fileInput = cell?.querySelector('[data-avatar-input]');
    const fileName = cell?.querySelector('[data-avatar-file-name]');
    const profileId = form?.querySelector('[name="id"]')?.value;
    const profile = State.profiles.find((item) => item.id === profileId);

    if (hidden) hidden.value = '';
    if (fileInput) fileInput.value = '';
    if (preview) {
      const span = document.createElement('span');
      span.className = 'profile-avatar admin-avatar-preview';
      span.textContent = initials(displayName(profile));
      preview.replaceWith(span);
    }
    if (fileName) fileName.textContent = 'ล้างรูปแล้ว กดบันทึกเพื่อยืนยัน';
  }

  
  function getCachedBrandLogo() {
    try {
      const value = localStorage.getItem(BRAND_LOGO_CACHE_KEY);
      return isValidLogoDataUri(value) ? value : '';
    } catch {
      return '';
    }
  }

  function cacheBrandLogo(value) {
    try {
      if (isValidLogoDataUri(value)) {
        localStorage.setItem(BRAND_LOGO_CACHE_KEY, value);
      } else {
        localStorage.removeItem(BRAND_LOGO_CACHE_KEY);
      }
    } catch {
      // localStorage may be unavailable in some privacy modes.
    }
  }

  function getCustomBrandLogo() {
    const value = State.settings?.brand_logo_data_uri;
    if (isValidLogoDataUri(value)) return value;
    return getCachedBrandLogo();
  }

  function getBrandLogoDataUri() {
    return getCustomBrandLogo() || BRAND_LOGO_DATA_URI;
  }

  function syncBrandAssets() {
    const logo = getBrandLogoDataUri();

    let link = document.querySelector('link[rel="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    if (link.href !== logo) {
      link.href = logo;
      link.type = logo.startsWith('data:image/svg') ? 'image/svg+xml' : 'image/png';
    }

    let apple = document.querySelector('link[rel="apple-touch-icon"]');
    if (!apple) {
      apple = document.createElement('link');
      apple.rel = 'apple-touch-icon';
      document.head.appendChild(apple);
    }
    if (apple.href !== logo) apple.href = logo;
  }

  function isValidLogoDataUri(value) {
    return typeof value === 'string' && /^data:image\/(png|jpe?g|webp);base64,/i.test(value);
  }

  function normalizeStatusMasters(statuses) {
    const systemFallbacks = [
      { name: STATUS.PENDING, system_key: 'pending', color: '#64748b', sort_order: 10, is_active: true, is_final: false },
      { name: STATUS.ACTIVE, system_key: 'active', color: '#16a34a', sort_order: 20, is_active: true, is_final: false },
      { name: STATUS.EXPIRED, system_key: 'expired', color: '#dc2626', sort_order: 30, is_active: true, is_final: false },
      { name: STATUS.CLOSED, system_key: 'closed', color: '#7c3aed', sort_order: 40, is_active: true, is_final: true },
      { name: STATUS.CUSTOMER, system_key: 'customer', color: '#0891b2', sort_order: 50, is_active: true, is_final: true }
    ];

    const rows = Array.isArray(statuses) ? statuses : [];
    const byName = new Map(rows.map((item) => [normalize(item.name), item]));
    const merged = [...rows];

    for (const fallback of systemFallbacks) {
      if (!byName.has(normalize(fallback.name)) && !rows.some((item) => item.system_key === fallback.system_key)) {
        merged.push({ ...fallback, id: fallback.system_key });
      }
    }

    return merged
      .map((status, index) => ({
        id: String(status.id || status.system_key || status.name || index),
        name: status.name || '-',
        color: normalizeStatusColor(status.color),
        sort_order: Number(status.sort_order ?? 100),
        is_active: status.is_active !== false,
        is_final: Boolean(status.is_final),
        system_key: status.system_key || null,
        created_at: status.created_at || null,
        updated_at: status.updated_at || null
      }))
      .sort((a, b) => (a.sort_order - b.sort_order) || a.name.localeCompare(b.name, 'th'));
  }

  function normalizeStatusColor(color) {
    const value = String(color || '').trim();
    if (/^#[0-9a-f]{6}$/i.test(value)) return value;
    const tokenMap = {
      pending: '#64748b',
      active: '#16a34a',
      expired: '#dc2626',
      closed: '#7c3aed',
      customer: '#0891b2'
    };
    return tokenMap[value] || '#2563eb';
  }

  function getSelectableStatuses(includeId = '') {
    return State.demoStatuses.filter((status) => status.is_active || status.id === includeId);
  }

  function getStatusMetaById(id) {
    if (!id) return null;
    return State.demoStatuses.find((status) => String(status.id) === String(id)) || null;
  }

  function getStatusMetaByName(name) {
    const key = normalize(name);
    return State.demoStatuses.find((status) => normalize(status.name) === key) || null;
  }

  function getSystemStatusMeta(systemKey) {
    return State.demoStatuses.find((status) => status.system_key === systemKey) || null;
  }

  function getRoundStatusMeta(round) {
    if (!round) return null;
    return getStatusMetaById(round.status_id) || getStatusMetaByName(round.status) || null;
  }

  function getRoundStatusId(round) {
    return getRoundStatusMeta(round)?.id || '';
  }

  function getRoundStatusName(round) {
    return getRoundStatusMeta(round)?.name || round?.status || STATUS.PENDING;
  }

  function isFinalStatusMeta(status) {
    if (!status) return false;
    return Boolean(status.is_final) || FINAL_STATUSES.has(status.name) || ['closed', 'customer'].includes(status.system_key);
  }

  function isFinalStatusValue(value) {
    const status = getStatusMetaById(value) || getStatusMetaByName(value);
    return isFinalStatusMeta(status);
  }

  function isAutoManagedStatus(status) {
    if (!status) return true;
    return ['pending', 'active', 'expired'].includes(status.system_key) || [STATUS.PENDING, STATUS.ACTIVE, STATUS.EXPIRED].includes(status.name);
  }

  function getComputedStatusMeta(round) {
    const current = getRoundStatusMeta(round);
    if (current && isFinalStatusMeta(current)) return current;
    if (current && !isAutoManagedStatus(current)) return current;

    const today = todayISO();
    if (round?.start_date && today < round.start_date) return getSystemStatusMeta('pending') || getStatusMetaByName(STATUS.PENDING) || current;
    if (round?.end_date && today > round.end_date) return getSystemStatusMeta('expired') || getStatusMetaByName(STATUS.EXPIRED) || current;
    return getSystemStatusMeta('active') || getStatusMetaByName(STATUS.ACTIVE) || current;
  }

  function buildNotifications({ includeDismissed = false } = {}) {
    if (!State.dataLoaded) return [];

    const rows = getDemoRows();
    const allRows = getAllDemoRows();
    const rowByRound = new Map(allRows.map((row) => [row.round.id, row]));
    const stateMap = getNotificationStateMap();
    const notifications = [];

    const attachState = (item) => {
      const saved = stateMap.get(item.id) || {};
      return {
        ...item,
        readAt: saved.read_at || null,
        dismissedAt: saved.dismissed_at || null,
        isRead: Boolean(saved.read_at),
        isDismissed: Boolean(saved.dismissed_at)
      };
    };

    for (const row of rows) {
      if (!row.isFinalStatus && row.remainingDays >= 0 && row.remainingDays <= 7) {
        notifications.push({
          id: `near-${row.round.id}`,
          kind: 'near',
          icon: '⏳',
          title: `${row.company.company_name} ใกล้หมดอายุ`,
          detail: `เหลือ ${formatRemaining(row.remainingDays)} · สิ้นสุด ${formatDate(row.round.end_date)}`,
          date: row.round.end_date,
          href: `#demos/${row.round.id}`,
          severity: 2
        });
      }

      if ((row.statusSystemKey === 'expired' || row.effectiveStatus === STATUS.EXPIRED)) {
        notifications.push({
          id: `expired-${row.round.id}`,
          kind: 'expired',
          icon: '⚠',
          title: `${row.company.company_name} หมดอายุแล้ว`,
          detail: `${formatRemaining(row.remainingDays)} · ยังไม่ปิดรายการ`,
          date: row.round.end_date,
          href: `#demos/${row.round.id}`,
          severity: 1
        });
      }
    }

    for (const email of State.emailLogs || []) {
      if (!['error', 'queued'].includes(email.sent_status)) continue;
      const row = rowByRound.get(email.demo_round_id);
      const isError = email.sent_status === 'error';
      notifications.push({
        id: `email-${email.id}`,
        kind: 'email',
        icon: isError ? '✕' : '✉',
        title: isError ? 'อีเมลส่งไม่สำเร็จ' : 'อีเมลรอส่ง',
        detail: `${row?.company?.company_name || 'ไม่พบรายการเดโม'} · ${email.subject || '-'}`,
        date: email.sent_at || email.created_at || '',
        href: row ? `#demos/${row.round.id}` : '#demos',
        severity: isError ? 0 : 3
      });
    }

    return notifications
      .map(attachState)
      .filter((item) => includeDismissed || !item.isDismissed)
      .sort((a, b) => {
        if (a.severity !== b.severity) return a.severity - b.severity;
        return new Date(a.date || 0) - new Date(b.date || 0);
      })
      .slice(0, 99);
  }

  function getNotificationStateMap() {
    return new Map((State.notificationStates || []).map((row) => [row.notification_key, row]));
  }

  function countUnreadNotifications(notifications = buildNotifications()) {
    return notifications.filter((item) => !item.isRead && !item.isDismissed).length;
  }

  function getVisibleNotificationsByKind(kind = 'all') {
    const notifications = buildNotifications();
    return kind === 'all' ? notifications : notifications.filter((item) => item.kind === kind);
  }

  async function markCurrentNotificationsRead() {
    const unread = buildNotifications().filter((item) => !item.isRead && !item.isDismissed);
    if (!unread.length) return;
    await saveNotificationStates(unread.map((item) => ({
      notification_key: item.id,
      read_at: new Date().toISOString(),
      dismissed_at: null
    })));
  }

  async function dismissNotification(key) {
    if (!key) return;
    const stateMap = getNotificationStateMap();
    const saved = stateMap.get(key) || {};
    const now = new Date().toISOString();

    await saveNotificationStates([{
      notification_key: key,
      read_at: saved.read_at || now,
      dismissed_at: now
    }]);

    render();
  }

  async function dismissVisibleNotifications(kind = 'all') {
    const items = getVisibleNotificationsByKind(kind);
    if (!items.length) return;

    const now = new Date().toISOString();
    await saveNotificationStates(items.map((item) => ({
      notification_key: item.id,
      read_at: item.readAt || now,
      dismissed_at: now
    })));

    toast('ล้างแจ้งเตือนแล้ว', 'success');
    render();
  }

  async function saveNotificationStates(rows) {
    if (!State.session?.user || !rows.length) return;

    const userId = State.session.user.id;
    const now = new Date().toISOString();
    const payload = rows.map((row) => ({
      user_id: userId,
      notification_key: row.notification_key,
      read_at: row.read_at || null,
      dismissed_at: row.dismissed_at || null,
      updated_at: now
    }));

    const { error } = await State.sb
      .from('notification_states')
      .upsert(payload, { onConflict: 'user_id,notification_key' });
    if (error) throw error;

    mergeNotificationStates(payload);
  }

  function mergeNotificationStates(rows) {
    const map = new Map((State.notificationStates || []).map((row) => [row.notification_key, row]));
    for (const row of rows) {
      map.set(row.notification_key, {
        ...(map.get(row.notification_key) || {}),
        ...row
      });
    }
    State.notificationStates = Array.from(map.values());
  }

  function renderNotificationPanel(notifications) {
    const nearCount = notifications.filter((item) => item.kind === 'near').length;
    const expiredCount = notifications.filter((item) => item.kind === 'expired').length;
    const emailCount = notifications.filter((item) => item.kind === 'email').length;
    const unreadCount = countUnreadNotifications(notifications);
    const activeKind = State.notificationFilter || 'all';
    const visibleItems = activeKind === 'all'
      ? notifications
      : notifications.filter((item) => item.kind === activeKind);
    const items = visibleItems.slice(0, 12);

    return `
      <section class="notification-panel" id="notification-panel" aria-label="รายการแจ้งเตือน">
        <header class="notification-head">
          <div>
            <strong>แจ้งเตือน${unreadCount ? ` (${unreadCount} ใหม่)` : ''}</strong>
            <p>กด “อ่านแล้วทั้งหมด” เมื่อตรวจสอบเรียบร้อย หรือกด × เพื่อซ่อนเฉพาะรายการ</p>
          </div>
          <button class="btn small ghost" type="button" data-action="notification-close">ปิด</button>
        </header>
        <div class="notification-tabs">
          ${notificationTab('all', `ทั้งหมด ${notifications.length}`, activeKind)}
          ${notificationTab('near', `ใกล้หมดอายุ ${nearCount}`, activeKind)}
          ${notificationTab('expired', `หมดอายุ ${expiredCount}`, activeKind)}
          ${notificationTab('email', `อีเมล ${emailCount}`, activeKind)}
        </div>
        <div class="notification-list">
          ${items.length ? items.map((item) => `
            <div class="notification-item ${escapeAttr(item.kind)} ${item.isRead ? 'read' : 'unread'}">
              <a class="notification-link" href="${escapeAttr(item.href)}">
                <span class="notification-icon">${escapeHTML(item.icon)}</span>
                <span class="notification-content">
                  <strong>${escapeHTML(item.title)}</strong>
                  <small>${escapeHTML(item.detail)}</small>
                </span>
                <span class="notification-date">${escapeHTML(item.date ? formatDate(item.date) : '-')}</span>
              </a>
              <button class="notification-dismiss" type="button" data-action="notification-dismiss" data-key="${escapeAttr(item.id)}" title="ปิดแจ้งเตือนนี้" aria-label="ปิดแจ้งเตือนนี้">×</button>
            </div>
          `).join('') : '<div class="empty compact-empty">ไม่มีแจ้งเตือนในหมวดนี้</div>'}
        </div>
        <footer class="notification-footer">
          <button class="btn small secondary" type="button" data-action="notification-filter" data-kind="${escapeAttr(activeKind)}">ดูในรายการเดโม</button>
          <button class="btn small ghost" type="button" data-action="notification-mark-all-read" ${unreadCount ? '' : 'disabled'}>อ่านแล้วทั้งหมด</button>
          <button class="btn small ghost" type="button" data-action="notification-clear-all" data-kind="${escapeAttr(activeKind)}" ${visibleItems.length ? '' : 'disabled'}>ล้างทั้งหมด</button>
        </footer>
      </section>
    `;
  }

  function notificationTab(kind, label, activeKind) {
    return `<button class="notification-tab ${activeKind === kind ? 'active' : ''}" type="button" data-action="notification-tab" data-kind="${escapeAttr(kind)}">${escapeHTML(label)}</button>`;
  }

  function applyNotificationFilter(kind) {
    State.notificationsOpen = false;
    State.filters = {
      search: '',
      status: '',
      responsible: '',
      module: '',
      sort: 'updated_desc',
      nearOnly: false,
      attention: ''
    };

    if (kind === 'near') {
      State.filters.nearOnly = true;
    } else if (kind === 'expired') {
      State.filters.status = getSystemStatusMeta('expired')?.id || STATUS.EXPIRED;
    }

    State.demoPage = 1;
    location.hash = '#demos';
    render();
  }

  function renderLoadNotice() {
    if (State.loading) {
      return `<div class="config-warning">${escapeHTML(State.loadingMessage || 'กำลังโหลดข้อมูล...')}</div>`;
    }

    if (State.dataError && State.dataLoaded) {
      return `
        <div class="config-warning">
          โหลดข้อมูลล่าสุดบางส่วนไม่สำเร็จ: ${escapeHTML(State.dataError)}
          <div style="margin-top:10px">
            <button class="btn small ghost" data-action="reload">ลองโหลดใหม่</button>
          </div>
        </div>
      `;
    }

    return '';
  }

  function renderRoute(route) {
    if (!State.dataLoaded) {
      if (State.dataError) {
        return `
          <section class="loading-card error-card">
            <h1>โหลดข้อมูลไม่สำเร็จ</h1>
            <p>${escapeHTML(State.dataError)}</p>
            <div class="actions" style="justify-content:center; margin-top:14px">
              <button class="btn primary" data-action="reload">ลองโหลดใหม่</button>
              <button class="btn ghost" data-action="logout">ออกจากระบบ</button>
            </div>
          </section>
        `;
      }

      return `
        <section class="loading-card">
          <div class="spinner"></div>
          <p>${escapeHTML(State.loadingMessage || 'กำลังโหลดข้อมูล...')}</p>
          <p class="muted small-text">ถ้าหน้านี้ค้างนาน ให้กดรีเฟรชข้อมูล</p>
          <div class="actions" style="justify-content:center; margin-top:14px">
            <button class="btn ghost" data-action="reload">รีเฟรชข้อมูล</button>
          </div>
        </section>
      `;
    }

    if (route === '#dashboard' || route === '') return renderDashboard();
    if (route === '#demos') return renderDemoList();
    if (route === '#reports') return renderReportPage();
    if (route === '#demos/new') return renderDemoForm();
    if (route.startsWith('#demos/new/renew/')) return renderDemoForm({ renewFromId: route.replace('#demos/new/renew/', '') });
    if (route.startsWith('#demos/edit/')) return renderDemoForm({ editId: route.replace('#demos/edit/', '') });
    if (route.startsWith('#demos/')) return renderDemoDetail(route.replace('#demos/', ''));
    if (route === '#admin') return userIsAdmin() ? renderAdmin() : renderForbidden();
    return renderNotFound();
  }

  function renderTopbar(title, subtitle = '', actions = '') {
    return `
      <div class="topbar">
        <div class="page-title">
          <h1>${escapeHTML(title)}</h1>
          ${subtitle ? `<p>${escapeHTML(subtitle)}</p>` : ''}
        </div>
        <div class="actions">
          ${actions}
          <button class="btn ghost" data-action="reload">รีเฟรช</button>
        </div>
      </div>
    `;
  }

  function renderDashboard() {
    const start = State.dashboardRange.start;
    const end = State.dashboardRange.end;
    const rows = getDemoRows().filter((row) => dateInRange(row.round.created_at?.slice(0, 10), start, end));
    const chartRows = rows;

    const chartModuleCounts = countByModule(chartRows);
    const chartTotal = chartRows.length;
    const near7 = rows
      .filter((row) => !row.isFinalStatus && row.remainingDays >= 0 && row.remainingDays <= 7)
      .sort((a, b) => a.remainingDays - b.remainingDays);

    const expired = rows
      .filter((row) => (row.statusSystemKey === 'expired' || row.effectiveStatus === STATUS.EXPIRED))
      .sort((a, b) => a.remainingDays - b.remainingDays);

    const latest = [...rows]
      .sort((a, b) => new Date(b.round.created_at || 0) - new Date(a.round.created_at || 0));

    const customers = rows
      .filter((row) => (row.statusSystemKey === 'customer' || row.effectiveStatus === STATUS.CUSTOMER))
      .sort((a, b) => new Date(b.round.updated_at || 0) - new Date(a.round.updated_at || 0));

    return `
      ${renderTopbar('แดชบอร์ด', '', `
        <a class="btn primary" href="#demos/new">+ สร้างเดโม</a>
      `)}
      <section class="festive-welcome" aria-label="ภาพรวมงานเดโม">
        <div><span class="festive-kicker">CUSTOMER SUPPORT WORKSPACE</span><h2>ติดตามทุกเดโมได้ในที่เดียว</h2><p>เริ่มจากงานที่ต้องดูแลวันนี้ แล้วติดตามความคืบหน้าของลูกค้าได้อย่างต่อเนื่อง</p></div>
        <img class="festive-illustration" src="./assets/christmas-assets/illustrations/dashboard-festive.svg" alt="" aria-hidden="true">
      </section>
      <section class="card dashboard-control-card">
        <div class="filters compact dashboard-controls">
          <div class="field">
            <label>วันที่สร้างรายการ: เริ่ม</label>
            <input class="input" type="date" data-dashboard-range="start" value="${escapeAttr(start)}">
          </div>
          <div class="field">
            <label>วันที่สร้างรายการ: สิ้นสุด</label>
            <input class="input" type="date" data-dashboard-range="end" value="${escapeAttr(end)}">
          </div>
          <div class="dashboard-quick-row">
            ${userIsAdmin() ? '<button class="btn warning" data-action="reminder-review">ตรวจสอบอีเมลเตือน</button>' : ''}
            <button class="btn ghost" type="button" data-action="dashboard-range-reset">ล้างช่วงวันที่</button>
            ${compactStatCard('เดโมในช่วงที่เลือก', rows.length)}
            ${compactStatCard('ใกล้หมดอายุ 7 วัน', near7.length)}
          </div>
        </div>
      </section>

      <section class="card today-work-card content-gap">
        <div class="section-title"><div><h2>งานที่ต้องทำวันนี้</h2><p class="muted">เรียงตามความเร่งด่วนเพื่อให้ทีมเริ่มจากงานสำคัญ</p></div></div>
        <div class="today-work-grid">
          ${renderTodayWorkCard('ใกล้หมดอายุภายใน 3 วัน', near7.filter((row) => row.remainingDays <= 3), 'warning', 'near3')}
          ${renderTodayWorkCard('หมดอายุแต่ยังไม่ปิดรายการ', expired, 'danger', 'expired')}
          ${renderTodayWorkCard('เดโมที่กำลังใช้งาน', rows.filter((row) => row.effectiveStatus === STATUS.ACTIVE), 'primary', 'active')}
        </div>
      </section>

      <section class="card content-gap">
        <div class="section-title">
          <h2>สรุปตามสถานะ</h2>
          <span class="muted small-text">อ้างอิงช่วงวันที่ที่เลือก</span>
        </div>
        ${renderStatusSummaryCards(rows)}
      </section>

      <section class="grid two content-gap">
        <div class="card">
          <div class="section-title"><h2>อัตราเป็นลูกค้า</h2><span class="muted small-text">นับบริษัทไม่ซ้ำจากรอบล่าสุด</span></div>
          ${customerRateCard(customers.length, chartTotal)}
        </div>
        <div class="card">
          <div class="section-title"><h2>จำนวนตามโมดูล</h2></div>
          ${barChart(chartModuleCounts, chartTotal)}
        </div>
      </section>

      <section class="grid two content-gap">
        ${miniTable('ใกล้หมดอายุภายใน 7 วัน', near7, true, 'near7')}
        ${miniTable('หมดอายุแต่ยังไม่ปิดรายการ', expired, true, 'expired')}
        ${miniTable('รายการล่าสุด', latest, false, 'latest')}
        ${miniTable('เป็นลูกค้าแล้วล่าสุด', customers, false, 'customers')}
      </section>
    `;
  }

  function compactStatCard(label, value) {
    return `
      <div class="dashboard-compact-stat">
        <span>${escapeHTML(label)}</span>
        <strong>${Number(value || 0).toLocaleString('th-TH')}</strong>
      </div>
    `;
  }

  function renderTodayWorkCard(label, rows, tone, attention) {
    return `<button class="today-work-item ${tone}" type="button" data-action="dashboard-attention-filter" data-attention="${escapeAttr(attention)}"><span>${escapeHTML(label)}</span><strong>${rows.length.toLocaleString('th-TH')}</strong><small>เปิดรายการที่กรองแล้ว →</small></button>`;
  }

  function customerRateCard(customerCount, totalCount) {
    const total = Number(totalCount || 0);
    const customers = Number(customerCount || 0);
    const percent = total ? Math.round((customers / total) * 100) : 0;

    return `
      <div class="customer-rate-kpi">
        <div class="customer-rate-meter" style="--rate:${percent}%">
          <span>${percent}%</span>
        </div>
        <div>
          <strong>${customers.toLocaleString('th-TH')} / ${total.toLocaleString('th-TH')} บริษัท</strong>
          <p class="muted">บริษัทที่สถานะรอบล่าสุดเป็นลูกค้าแล้ว เทียบกับบริษัททั้งหมด</p>
        </div>
      </div>
    `;
  }

  function renderStatusSummaryCards(rows) {
    const total = Math.max(rows.length, 1);
    const statuses = State.demoStatuses.length ? State.demoStatuses : normalizeStatusMasters([]);
    const countById = {};
    const countByName = {};

    for (const row of rows) {
      if (row.effectiveStatusId) countById[row.effectiveStatusId] = (countById[row.effectiveStatusId] || 0) + 1;
      countByName[row.effectiveStatus] = (countByName[row.effectiveStatus] || 0) + 1;
    }

    return `
      <div class="status-summary-grid">
        ${statuses.map((status) => {
          const value = countById[status.id] ?? countByName[status.name] ?? 0;
          const percent = Math.round((value / total) * 100);
          return `
            <button class="status-summary-card" type="button" data-action="dashboard-status-filter" data-status-id="${escapeAttr(status.id)}" style="--status-color:${escapeAttr(normalizeStatusColor(status.color))}">
              <div class="status-summary-top">
                <span class="status-color-dot"></span>
                <span>${escapeHTML(status.name)}</span>
              </div>
              <strong>${value.toLocaleString('th-TH')}</strong>
              <div class="status-summary-percent">${percent}% ของรายการ</div>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function miniTable(title, rows, showDays, pageKey) {
    const pageInfo = paginateRows(rows, State.dashboardPages[pageKey] || 1, DASHBOARD_TABLE_PAGE_SIZE);
    State.dashboardPages[pageKey] = pageInfo.page;
    const pageRows = pageInfo.rows;

    return `
      <div class="card">
        <div class="section-title">
          <h2>${escapeHTML(title)}</h2>
          <span class="muted small-text">${rows.length.toLocaleString('th-TH')} รายการ</span>
        </div>
        ${pageRows.length ? `
          <div class="table-wrap compact-table" style="margin-top:12px">
            <table>
              <thead>
                <tr>
                  <th>บริษัท</th>
                  <th>สถานะ</th>
                  <th>${showDays ? 'วันคงเหลือ' : 'ผู้รับผิดชอบ'}</th>
                  <th>บันทึกล่าสุด</th>
                </tr>
              </thead>
              <tbody>
                ${pageRows.map((row) => `
                  <tr>
                    <td data-label="บริษัท"><a href="#demos/${row.round.id}"><strong>${escapeHTML(row.company.company_name)}</strong></a></td>
                    <td data-label="สถานะ">${statusBadge(row.effectiveStatus)}</td>
                    <td data-label="${showDays ? 'วันคงเหลือ' : 'ผู้รับผิดชอบ'}">${showDays ? formatRemaining(row.remainingDays) : escapeHTML(displayName(row.responsible))}</td>
                    <td data-label="บันทึกล่าสุด" class="cell-ellipsis" title="${escapeAttr(row.latestLog?.message || '-')}">${escapeHTML(row.latestLog?.message || '-')}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ${renderPagination('dashboard', pageKey, pageInfo.page, pageInfo.totalPages, rows.length)}
        ` : `<div class="empty"><strong>ยังไม่มีข้อมูลในส่วนนี้</strong><span>ลองปรับช่วงวันที่ หรือตรวจสอบรายการเดโมอีกครั้ง</span><a class="btn small ghost" href="#demos">ไปยังรายการเดโม</a></div>`}
      </div>
    `;
  }

  function renderDemoList() {
    const rows = getFilteredRows();
    const isCalendarView = State.demoView === 'calendar';
    const attentionLabels = {
      near3: 'ใกล้หมดอายุภายใน 3 วัน',
      expired: 'หมดอายุแต่ยังไม่ปิดรายการ',
      active: 'เดโมที่กำลังใช้งาน'
    };
    const attentionLabel = attentionLabels[State.filters.attention] || '';
    if (isCalendarView) {
      State.demoGridRows = [];
    }

    return `
      ${renderTopbar('รายการเดโม', '', `
        <a class="btn primary" href="#demos/new">+ สร้างเดโม</a>
        <button class="btn secondary" data-action="report-export">ส่งออก Excel</button>
      `)}
      <section class="card">
        ${attentionLabel ? `<div class="dashboard-filter-hint" role="status">กำลังแสดงงานจากแดชบอร์ด: <strong>${escapeHTML(attentionLabel)}</strong></div>` : ''}
        <div class="demo-list-toolbar">
          <div>
            <h2>${isCalendarView ? 'ปฏิทินวันหมดอายุ Demo' : 'ตารางรายการเดโม'}</h2>
            <p>${isCalendarView ? 'แสดงตามวันที่สิ้นสุด Demo และใช้สีตามสถานะ' : 'ค้นหา กรอง และจัดการรายการเดโม'}</p>
          </div>
          ${renderDemoViewToggle()}
        </div>
        <div class="filters">
          <div class="field search-field">
            <label>ค้นหา</label>
            <input class="input" data-filter="search" value="${escapeAttr(State.filters.search)}" placeholder="บริษัท ผู้ติดต่อ อีเมล โมดูล ผู้รับผิดชอบ">
          </div>
          <div class="field">
            <label>สถานะ</label>
            <select class="select" data-filter="status">
              ${option('', 'ทุกสถานะ', State.filters.status)}
              ${getSelectableStatuses().map((status) => option(status.id, status.name, State.filters.status)).join('')}
            </select>
          </div>
          <div class="field">
            <label>ผู้รับผิดชอบ</label>
            <select class="select" data-filter="responsible">
              ${option('', 'ทุกคน', State.filters.responsible)}
              ${State.responsiblePeople.map((person) => option(person.id, person.name, State.filters.responsible)).join('')}
            </select>
          </div>
          <div class="field">
            <label>โมดูล</label>
            <select class="select" data-filter="module">
              ${option('', 'ทุกโมดูล', State.filters.module)}
              ${State.modules.map((module) => option(module.id, module.name, State.filters.module)).join('')}
            </select>
          </div>
          <div class="field">
            <label>จัดเรียง</label>
            <select class="select" data-filter="sort">
              ${option('updated_desc', 'แก้ไขล่าสุด', State.filters.sort)}
              ${option('created_desc', 'สร้างล่าสุด', State.filters.sort)}
              ${option('start_asc', 'วันที่เริ่ม', State.filters.sort)}
              ${option('end_asc', 'วันที่สิ้นสุด', State.filters.sort)}
              ${option('remaining_asc', 'วันคงเหลือ', State.filters.sort)}
              ${option('company_asc', 'ชื่อบริษัท', State.filters.sort)}
              ${option('status_asc', 'สถานะ', State.filters.sort)}
            </select>
          </div>
          <label class="check-card">
            <input type="checkbox" data-filter="nearOnly" ${State.filters.nearOnly ? 'checked' : ''}>
            ใกล้หมดอายุ 7 วัน
          </label>
          <button class="btn ghost" type="button" data-action="demo-filter-reset">ล้างตัวกรอง</button>
        </div>
        ${isCalendarView
          ? renderDemoCalendar(rows)
          : renderDemoTable(rows)}
      </section>
    `;
  }

  function renderDemoViewToggle() {
    return `
      <div class="view-toggle" aria-label="สลับรูปแบบรายการเดโม">
        <button class="btn small ${State.demoView === 'table' ? 'primary' : 'ghost'}" type="button" data-action="demo-view" data-view="table" aria-pressed="${State.demoView === 'table'}">ตาราง</button>
        <button class="btn small ${State.demoView === 'calendar' ? 'primary' : 'ghost'}" type="button" data-action="demo-view" data-view="calendar" aria-pressed="${State.demoView === 'calendar'}">ปฏิทิน</button>
      </div>
    `;
  }

  function renderDemoCalendar(rows) {
    const monthKey = State.demoCalendarMonth || currentMonthKey();
    const [yearText, monthText] = monthKey.split('-');
    const year = Number(yearText);
    const monthIndex = Number(monthText) - 1;
    const firstDay = new Date(year, monthIndex, 1);
    const firstWeekday = firstDay.getDay();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
    const today = todayISO();
    const monthRows = rows.filter((row) => row.round.end_date && row.round.end_date.slice(0, 7) === monthKey);
    const rowsByDate = monthRows.reduce((map, row) => {
      const key = row.round.end_date;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(row);
      return map;
    }, new Map());

    const weekdays = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
    const cells = Array.from({ length: totalCells }, (_item, index) => {
      const dayNumber = index - firstWeekday + 1;
      const inMonth = dayNumber >= 1 && dayNumber <= daysInMonth;
      const dateKey = inMonth ? `${monthKey}-${String(dayNumber).padStart(2, '0')}` : '';
      const events = rowsByDate.get(dateKey) || [];

      return `
        <div class="calendar-day ${inMonth ? '' : 'outside'} ${dateKey === today ? 'today' : ''}">
          <div class="calendar-day-number">${inMonth ? dayNumber.toLocaleString('th-TH') : ''}</div>
          <div class="calendar-events">
            ${events.map((row) => renderCalendarEvent(row)).join('')}
          </div>
        </div>
      `;
    });

    return `
      <div class="calendar-shell">
        <div class="calendar-header">
          <div>
            <h3>${escapeHTML(formatCalendarMonth(monthKey))}</h3>
            <p>${monthRows.length.toLocaleString('th-TH')} รายการหมดอายุในเดือนนี้</p>
          </div>
          <div class="calendar-actions">
            <button class="btn small ghost" type="button" data-action="calendar-month" data-month="${escapeAttr(shiftMonthKey(monthKey, -1))}">ก่อนหน้า</button>
            <button class="btn small ghost" type="button" data-action="calendar-month" data-month="${escapeAttr(currentMonthKey())}">เดือนนี้</button>
            <button class="btn small ghost" type="button" data-action="calendar-month" data-month="${escapeAttr(shiftMonthKey(monthKey, 1))}">ถัดไป</button>
          </div>
        </div>
        <p class="horizontal-scroll-hint calendar-scroll-hint">เลื่อนปฏิทินซ้าย–ขวาเพื่อดูทุกวัน</p>
        <div class="calendar-scroll" tabindex="0" aria-label="ปฏิทิน Demo เลื่อนในแนวนอนได้">
          <div class="calendar-weekdays">
            ${weekdays.map((day) => `<span>${day}</span>`).join('')}
          </div>
          <div class="calendar-grid">
            ${cells.join('')}
          </div>
        </div>
        ${monthRows.length ? '' : '<div class="empty">ไม่มี Demo ที่หมดอายุในเดือนนี้ตามตัวกรองปัจจุบัน</div>'}
      </div>
    `;
  }

  function renderCalendarEvent(row) {
    const statusMeta = getRoundStatusMeta(row.round);
    const color = normalizeStatusColor(statusMeta?.color);
    const title = `${row.company.company_name} · ${row.effectiveStatus} · หมดอายุ ${formatDate(row.round.end_date)}`;

    return `
      <a class="calendar-event" href="#demos/${row.round.id}" title="${escapeAttr(title)}" style="--status-color:${escapeAttr(color)}">
        <span class="calendar-event-dot" aria-hidden="true"></span>
        <span class="calendar-event-main">${escapeHTML(row.company.company_name)}</span>
        <small>${escapeHTML(row.effectiveStatus)}</small>
      </a>
    `;
  }



  function renderDemoTable(rows) {
    State.demoGridRows = rows;
    if (!rows.length) return '<div class="empty">ไม่พบรายการเดโม</div>';

    if (!window.agGrid || typeof window.agGrid.createGrid !== 'function') {
      requestAgGrid();
      return `
        <div class="config-warning">
          กำลังโหลดตารางขั้นสูง... ระบบจะแสดงตารางสำรองชั่วคราว
        </div>
        ${renderLegacyDemoTable(rows)}
      `;
    }

    return `
      <div class="ag-grid-toolbar">
        <div>
          <strong>${rows.length.toLocaleString('th-TH')} รายการ</strong>
          <span class="muted small-text">เลื่อนตารางซ้าย–ขวาเพื่อดูข้อมูลและคำสั่งทั้งหมด</span>
        </div>
      </div>
      <div id="demo-ag-grid" class="demo-ag-grid" data-ag-grid="demo-list" aria-label="ตารางรายการเดโม"></div>
    `;
  }

  function requestAgGrid() {
    if (State.agGridLoadRequested || !window.DemoCrmVendorLoader) return;
    State.agGridLoadRequested = true;
    window.DemoCrmVendorLoader.load('ag-grid')
      .then(() => render())
      .catch((error) => {
        console.warn('AG Grid unavailable; using legacy table', error);
        toast('โหลดตารางขั้นสูงไม่สำเร็จ จึงใช้ตารางสำรอง', 'warning');
      });
  }

  function hydrateDemoGrid() {
    const gridEl = $('#demo-ag-grid');
    if (!gridEl) {
      State.demoGridRows = [];
      return;
    }

    if (!window.agGrid || typeof window.agGrid.createGrid !== 'function') return;

    const gridOptions = buildDemoGridOptions(State.demoGridRows || []);
    State.demoGridApi = window.agGrid.createGrid(gridEl, gridOptions);
    if (State.demoGridColumnState?.length && State.demoGridApi.applyColumnState) {
      State.demoGridApi.applyColumnState({ state: State.demoGridColumnState.map((column) => (
        column.colId === 'actions' ? { ...column, pinned: 'right' } : column.colId === 'companyName' ? { ...column, pinned: 'left' } : column
      )), applyOrder: true });
    }
    if (State.demoGridFilterModel && State.demoGridApi.setFilterModel) {
      State.demoGridApi.setFilterModel(State.demoGridFilterModel);
    }
    sizeDemoPinnedColumns(State.demoGridApi);
  }

  function sizeDemoPinnedColumns(api) {
    const grid = $('#demo-ag-grid');
    if (!grid || !api?.getColumnState || !api.applyColumnState) return;
    const width = grid.clientWidth;
    if (!width) return;
    const actionWidth = width < 500 ? 64 : 100;
    const companyWidth = width < 500 ? Math.max(100, Math.floor(width * 0.46)) : Math.min(280, width - actionWidth - 54);
    const state = api.getColumnState();
    const company = state.find((column) => column.colId === 'companyName');
    const actions = state.find((column) => column.colId === 'actions');
    if (company?.width === companyWidth && company.pinned === 'left' && actions?.width === actionWidth && actions.pinned === 'right') return;
    api.applyColumnState({ state: [{ colId: 'companyName', pinned: 'left', width: companyWidth }, { colId: 'actions', pinned: 'right', width: actionWidth }] });
  }

  function destroyDemoGrid() {
    if (!State.demoGridApi || typeof State.demoGridApi.destroy !== 'function') return;
    try {
      if (State.demoGridApi.getColumnState) {
        State.demoGridColumnState = State.demoGridApi.getColumnState();
      }
      if (State.demoGridApi.getFilterModel) {
        State.demoGridFilterModel = State.demoGridApi.getFilterModel();
      }
      State.demoGridApi.destroy();
    } catch (error) {
      console.warn('Destroy AG Grid failed', error);
    } finally {
      State.demoGridApi = null;
    }
  }

  function buildDemoGridOptions(rows) {
    return {
      rowData: rows.map(mapDemoGridRow),
      columnDefs: getDemoGridColumnDefs(),
      defaultColDef: {
        sortable: true,
        filter: true,
        resizable: true,
        minWidth: 120,
        wrapHeaderText: true,
        autoHeaderHeight: true
      },
      pagination: true,
      paginationPageSize: DEMO_LIST_PAGE_SIZE,
      paginationPageSizeSelector: [10, 20, 50, 100],
      domLayout: 'normal',
      animateRows: false,
      rowHeight: 52,
      onGridSizeChanged: (params) => sizeDemoPinnedColumns(params.api),
      headerHeight: 46,
      suppressCellFocus: false,
      suppressDragLeaveHidesColumns: true,
      ensureDomOrder: true,
      localeText: getAgGridThaiLocaleText(),
      getRowId: (params) => String(params.data?.roundId || ''),
      overlayNoRowsTemplate: '<span class="ag-grid-empty">ไม่พบรายการเดโม</span>'
    };
  }

  function getDemoGridColumnDefs() {
    return [
      {
        headerName: 'ชื่อบริษัท',
        field: 'companyName',
        pinned: 'left',
        lockPinned: true,
        lockPosition: 'left',
        suppressMovable: true,
        minWidth: 100,
        width: 150,
        autoHeight: true,
        filter: 'agTextColumnFilter',
        cellRenderer: (params) => renderGridCompanyCell(params.data)
      },
      {
        headerName: 'ผู้ติดต่อ',
        field: 'contactName',
        minWidth: 160,
        filter: 'agTextColumnFilter'
      },
      {
        headerName: 'อีเมลผู้ติดต่อ',
        field: 'contactEmailsText',
        minWidth: 260,
        filter: 'agTextColumnFilter',
        cellRenderer: (params) => renderGridContactCell(params.data)
      },
      {
        headerName: 'สถานะ',
        field: 'status',
        minWidth: 150,
        filter: 'agTextColumnFilter',
        cellRenderer: (params) => statusBadge(params.data?.status || '-')
      },
      {
        headerName: 'ผู้รับผิดชอบ',
        field: 'responsibleName',
        minWidth: 170,
        filter: 'agTextColumnFilter'
      },
      {
        headerName: 'เริ่ม',
        field: 'startDate',
        minWidth: 130,
        filter: 'agTextColumnFilter',
        valueFormatter: (params) => formatDate(params.value)
      },
      {
        headerName: 'สิ้นสุด',
        field: 'endDate',
        minWidth: 130,
        filter: 'agTextColumnFilter',
        valueFormatter: (params) => formatDate(params.value)
      },
      {
        headerName: 'วันรอบนี้',
        field: 'totalDays',
        minWidth: 125,
        filter: 'agNumberColumnFilter',
        type: 'rightAligned'
      },
      {
        headerName: 'วันคงเหลือ',
        field: 'remainingDays',
        minWidth: 155,
        filter: 'agNumberColumnFilter',
        type: 'rightAligned',
        cellRenderer: (params) => escapeHTML(formatRemaining(Number(params.value || 0)))
      },
      {
        headerName: 'วันสะสมทั้งหมด',
        field: 'accumulatedDays',
        minWidth: 155,
        filter: 'agNumberColumnFilter',
        type: 'rightAligned'
      },
      {
        headerName: 'โมดูล',
        field: 'modulesText',
        minWidth: 230,
        filter: 'agTextColumnFilter',
        tooltipField: 'modulesText'
      },
      {
        headerName: 'บันทึกล่าสุด',
        field: 'latestLogMessage',
        minWidth: 260,
        filter: 'agTextColumnFilter',
        tooltipField: 'latestLogMessage',
        cellRenderer: (params) => `<span class="ag-cell-ellipsis">${escapeHTML(params.value || '-')}</span>`
      },
      {
        headerName: 'แก้ไขล่าสุด',
        field: 'updatedAt',
        minWidth: 170,
        filter: 'agTextColumnFilter',
        valueFormatter: (params) => formatDateTime(params.value)
      },
      {
        headerName: 'จัดการ',
        field: 'actions',
        pinned: 'right',
        lockPinned: true,
        lockPosition: 'right',
        suppressMovable: true,
        sortable: false,
        filter: false,
        resizable: false,
        minWidth: 64,
        width: 64,
        maxWidth: 100,
        cellRenderer: (params) => renderGridActionCell(params.data?.sourceRow)
      }
    ];
  }

  function mapDemoGridRow(row) {
    return {
      sourceRow: row,
      roundId: row.round.id,
      companyName: row.company.company_name || '-',
      contactName: row.company.contact_name || '-',
      contactEmailsText: (row.company.contact_emails || []).join(', ') || '-',
      contactEmailsCopy: contactEmailsCopyText(row),
      status: row.effectiveStatus || '-',
      responsibleName: displayName(row.responsible),
      startDate: row.round.start_date || '',
      endDate: row.round.end_date || '',
      totalDays: Number(row.totalDays || 0),
      remainingDays: Number(row.remainingDays || 0),
      accumulatedDays: Number(row.accumulatedDays || 0),
      modulesText: row.modules.map((module) => module.name).join(', ') || '-',
      latestLogMessage: row.latestLog?.message || '-',
      updatedAt: row.round.updated_at || ''
    };
  }

  function renderGridCompanyCell(data) {
    if (!data) return '';
    return `
      <div class="company-copy-cell ag-grid-multi-cell">
        <a href="#demos/${escapeAttr(data.roundId)}"><strong>${escapeHTML(data.companyName)}</strong></a>
        <button class="btn tiny ghost" type="button" data-action="copy" data-copy="${escapeAttr(data.companyName)}" title="คัดลอกชื่อบริษัท" aria-label="คัดลอกชื่อบริษัท ${escapeAttr(data.companyName)}">คัดลอกชื่อบริษัท</button>
      </div>
    `;
  }

  function renderGridContactCell(data) {
    if (!data) return '';
    return `
      <div class="contact-copy-cell ag-grid-multi-cell">
        <span class="cell-main">${escapeHTML(data.contactEmailsText)}</span>
        <div class="cell-actions">
          <button class="btn tiny ghost" type="button" data-action="copy" data-copy="${escapeAttr(data.contactEmailsCopy)}" title="คัดลอกอีเมล" aria-label="คัดลอกอีเมล" ${data.contactEmailsCopy ? '' : 'disabled'}>คัดลอกอีเมล</button>
        </div>
      </div>
    `;
  }

  function renderGridActionCell(row) {
    if (!row) return '';
    const canDelete = canHardDelete(row);
    const canClose = canCloseDemoRound(row);

    return `
      <div class="demo-action-trigger-wrap"><button class="demo-action-trigger" type="button" aria-label="คำสั่งสำหรับ ${escapeAttr(row.company.company_name)}" aria-haspopup="true" aria-expanded="false">⋯</button><template class="demo-action-template">
        <a class="btn small ghost" href="#demos/${escapeAttr(row.round.id)}">ดู</a>
        <a class="btn small secondary" href="#demos/edit/${escapeAttr(row.round.id)}">แก้ไข</a>
        <a class="btn small success" href="#demos/new/renew/${escapeAttr(row.round.id)}">ต่ออายุ</a>
        ${canClose ? `<button class="btn small warning" type="button" data-action="demo-close" data-id="${escapeAttr(row.round.id)}">ปิด</button>` : ''}
        ${canShowFirstEmailAction(row) ? `<button class="btn small ghost" type="button" data-action="email-preview" data-id="${escapeAttr(row.round.id)}">อีเมล</button>` : ''}
        ${canDelete ? `<button class="btn small danger" type="button" data-action="demo-delete" data-id="${escapeAttr(row.round.id)}">ลบ</button>` : ''}
      </template></div>
    `;
  }

  function setupDemoActionMenus() {
    let activeTrigger = null;
    let menu = null;
    let closeTimer = null;
    const cancelClose = () => window.clearTimeout(closeTimer);
    const close = () => {
      cancelClose();
      if (activeTrigger) activeTrigger.setAttribute('aria-expanded', 'false');
      menu?.remove();
      menu = null;
      activeTrigger = null;
    };
    const scheduleClose = () => { cancelClose(); closeTimer = window.setTimeout(() => { if (!menu?.contains(document.activeElement)) close(); }, 250); };
    const open = (trigger) => {
      cancelClose();
      if (trigger === activeTrigger && menu) return;
      close();
      const template = trigger.parentElement.querySelector('.demo-action-template');
      if (!template) return;
      menu = document.createElement('div');
      menu.className = 'demo-action-menu';
      menu.setAttribute('role', 'menu');
      menu.setAttribute('aria-label', trigger.getAttribute('aria-label'));
      menu.appendChild(template.content.cloneNode(true));
      menu.querySelectorAll('a, button').forEach((item) => item.setAttribute('role', 'menuitem'));
      document.body.appendChild(menu);
      activeTrigger = trigger;
      trigger.setAttribute('aria-expanded', 'true');
      const rect = trigger.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      const left = Math.max(8, Math.min(window.innerWidth - menuRect.width - 8, rect.right - menuRect.width));
      const below = rect.bottom + 4;
      const top = below + menuRect.height <= window.innerHeight - 8 ? below : Math.max(8, rect.top - menuRect.height - 4);
      menu.style.left = `${left}px`;
      menu.style.top = `${top}px`;
    };
    document.addEventListener('pointerover', (event) => {
      if (event.pointerType !== 'mouse') return;
      const trigger = event.target.closest('.demo-action-trigger');
      if (trigger) open(trigger);
      else if (menu?.contains(event.target)) cancelClose();
    });
    document.addEventListener('pointerout', (event) => {
      if (event.pointerType !== 'mouse' || !activeTrigger) return;
      if ((activeTrigger.contains(event.target) || menu?.contains(event.target)) && !activeTrigger.contains(event.relatedTarget) && !menu?.contains(event.relatedTarget)) scheduleClose();
    });
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('.demo-action-trigger');
      if (trigger) { open(trigger); if (event.detail === 0) menu?.querySelector('[role="menuitem"]')?.focus(); return; }
      if (menu && (!menu.contains(event.target) || event.target.closest('a, button'))) close();
    });
    document.addEventListener('keydown', (event) => {
      const trigger = event.target.closest('.demo-action-trigger');
      if (trigger && ['Enter', ' ', 'ArrowDown'].includes(event.key)) {
        event.preventDefault();
        event.stopPropagation();
        open(trigger);
        menu?.querySelector('[role="menuitem"]')?.focus({ preventScroll: true });
        return;
      }
      if (!menu) return;
      if (event.key === 'Escape') { const trigger = activeTrigger; close(); trigger?.focus(); event.stopPropagation(); return; }
      if (!menu.contains(event.target) || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      const items = Array.from(menu.querySelectorAll('[role="menuitem"]'));
      const index = items.indexOf(document.activeElement);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      event.preventDefault();
      event.stopPropagation();
      items[next]?.focus();
    }, true);
    document.addEventListener('scroll', (event) => { if (menu && !menu.contains(event.target)) close(); }, true);
    window.addEventListener('resize', close);
  }

  function renderLegacyDemoTable(rows) {
    if (!rows.length) return '<div class="empty">ไม่พบรายการเดโม</div>';

    return `
      <div class="table-wrap demo-legacy-table">
        <table>
          <thead>
            <tr>
              <th>ชื่อบริษัท</th>
              <th>ผู้ติดต่อ</th>
              <th>อีเมลผู้ติดต่อ</th>
              <th>สถานะ</th>
              <th>ผู้รับผิดชอบ</th>
              <th>เริ่ม</th>
              <th>สิ้นสุด</th>
              <th>วันรอบนี้</th>
              <th>วันคงเหลือ</th>
              <th>วันสะสมทั้งหมด</th>
              <th>โมดูล</th>
              <th>บันทึกล่าสุด</th>
              <th>แก้ไขล่าสุด</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((row) => {
              return `
                <tr>
                  <td>
                    <div class="company-copy-cell">
                      <a href="#demos/${escapeAttr(row.round.id)}"><strong>${escapeHTML(row.company.company_name)}</strong></a>
                      <button class="btn tiny ghost" type="button" data-action="copy" data-copy="${escapeAttr(row.company.company_name)}" title="คัดลอกชื่อบริษัท" aria-label="คัดลอกชื่อบริษัท ${escapeAttr(row.company.company_name)}">คัดลอกชื่อบริษัท</button>
                    </div>
                  </td>
                  <td>${escapeHTML(row.company.contact_name || '-')}</td>
                  <td>
                    <div class="contact-copy-cell">
                      <span class="cell-main">${escapeHTML((row.company.contact_emails || []).join(', ') || '-')}</span>
                      <div class="cell-actions">
                        <button class="btn tiny ghost" type="button" data-action="copy" data-copy="${escapeAttr(contactEmailsCopyText(row))}" title="คัดลอกอีเมล" aria-label="คัดลอกอีเมล">คัดลอกอีเมล</button>
                      </div>
                    </div>
                  </td>
                  <td>${statusBadge(row.effectiveStatus)}</td>
                  <td>${escapeHTML(displayName(row.responsible))}</td>
                  <td>${formatDate(row.round.start_date)}</td>
                  <td>${formatDate(row.round.end_date)}</td>
                  <td>${row.totalDays}</td>
                  <td>${formatRemaining(row.remainingDays)}</td>
                  <td>${row.accumulatedDays}</td>
                  <td>${escapeHTML(row.modules.map((module) => module.name).join(', ') || '-')}</td>
                  <td>${escapeHTML(row.latestLog?.message || '-')}</td>
                  <td>${formatDateTime(row.round.updated_at)}</td>
                  <td>
                    ${renderGridActionCell(row)}
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function getAgGridThaiLocaleText() {
    return {
      page: 'หน้า',
      more: 'เพิ่มเติม',
      to: 'ถึง',
      of: 'จาก',
      next: 'ถัดไป',
      last: 'สุดท้าย',
      first: 'แรก',
      previous: 'ก่อนหน้า',
      loadingOoo: 'กำลังโหลด...',
      noRowsToShow: 'ไม่มีข้อมูล',
      searchOoo: 'ค้นหา...',
      equals: 'เท่ากับ',
      notEqual: 'ไม่เท่ากับ',
      contains: 'มีคำว่า',
      notContains: 'ไม่มีคำว่า',
      startsWith: 'ขึ้นต้นด้วย',
      endsWith: 'ลงท้ายด้วย',
      filterOoo: 'กรอง...',
      applyFilter: 'ใช้ตัวกรอง',
      resetFilter: 'ล้างตัวกรอง',
      clearFilter: 'ล้าง',
      blank: 'ว่าง',
      notBlank: 'ไม่ว่าง',
      andCondition: 'และ',
      orCondition: 'หรือ',
      sortAscending: 'เรียงจากน้อยไปมาก',
      sortDescending: 'เรียงจากมากไปน้อย',
      sortUnSort: 'ยกเลิกการเรียง'
    };
  }


  function renderReportPage() {
    const rows = getFilteredCompanyReportRows();
    const pageInfo = paginateRows(rows, State.reportPage, REPORT_PAGE_SIZE);
    State.reportPage = pageInfo.page;
    const pageRows = pageInfo.rows;

    return `
      ${renderTopbar('รายงาน', '', `
        <button class="btn secondary" data-action="company-report-export">ส่งออกรายงาน Excel</button>
      `)}
      <section class="report-toolbar card">
        <div class="field search-field">
          <label>ค้นหารายงาน</label>
          <input class="input" data-report-search value="${escapeAttr(State.reportSearch)}" placeholder="ค้นหาบริษัท ผู้ติดต่อ อีเมล ผู้รับผิดชอบ โมดูล หรือบันทึกล่าสุด">
        </div>
        <div class="report-toolbar-note">
          แสดง ${pageRows.length.toLocaleString('th-TH')} จาก ${rows.length.toLocaleString('th-TH')} บริษัท
        </div>
      </section>

      <section class="card report-board">
        <div class="section-title soft-title">
          <div>
            <h2>สรุปรายบริษัท</h2>
            <p class="muted small-text">เรียงจากบันทึกความคืบหน้าของบริษัทล่าสุดเท่านั้น ไม่รวมกิจกรรมระบบหรือการส่งอีเมล</p>
          </div>
        </div>
        ${renderReportCompanyCards(pageRows)}
        ${renderPagination('report', 'companies', pageInfo.page, pageInfo.totalPages, rows.length)}
      </section>
    `;
  }

  function renderReportCompanyCards(rows) {
    if (!rows.length) return '<div class="empty">ไม่พบข้อมูลรายงาน</div>';

    return `
      <div class="report-card-grid">
        ${rows.map((row) => `
          <article class="report-company-card">
            <div class="report-company-main">
              <div class="report-company-title">
                <a href="#demos/${row.round.id}">${escapeHTML(row.company.company_name)}</a>
                ${statusBadge(row.effectiveStatus)}
              </div>
              <div class="report-company-meta">
                <span>ผู้ติดต่อ: ${escapeHTML(row.company.contact_name || '-')}</span>
                <span>ผู้รับผิดชอบ: ${escapeHTML(displayName(row.responsible))}</span>
                <span>เดโม: ${formatDate(row.round.start_date)} - ${formatDate(row.round.end_date)}</span>
                <span>วันรอบนี้: ${row.totalDays} วัน · สะสม: ${row.accumulatedDays} วัน</span>
              </div>
              <div class="report-module-tags">
                ${row.modules.length
                  ? row.modules.slice(0, 4).map((module) => `<span>${escapeHTML(module.name)}</span>`).join('')
                  : '<span>ไม่มีโมดูล</span>'}
                ${row.modules.length > 4 ? `<span>+${row.modules.length - 4}</span>` : ''}
              </div>
            </div>
            <div class="report-company-log">
              <span>${row.latestLog ? 'บันทึกล่าสุด' : 'ยังไม่มีบันทึก'}</span>
              <p>${escapeHTML(row.latestLog?.message || 'ยังไม่มี activity log ของบริษัทนี้')}</p>
              <small>${row.latestLog ? formatDateTime(row.latestLog.created_at) : '—'}</small>
            </div>
            <div class="report-company-actions">
              <a class="btn small ghost" href="#demos/${row.round.id}" aria-label="ดูรายละเอียด ${escapeAttr(row.company.company_name)}">ดูรายละเอียด</a>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }


  function renderDemoForm({ editId = null, renewFromId = null } = {}) {
    const editRow = editId ? getDemoRow(editId) : null;
    const renewRow = renewFromId ? getDemoRow(renewFromId) : null;

    if (editId && !editRow) return renderNotFound();
    if (renewFromId && !renewRow) return renderNotFound();

    const source = editRow || renewRow;
    const company = source?.company || {};
    const round = source?.round || {};
    const title = editRow ? 'แก้ไขเดโม' : renewRow ? 'ต่ออายุเดโม' : 'สร้างเดโม';

    if (source && !State.sensitiveAccountsByRound.has(source.round.id)) {
      return `
        ${renderTopbar(title, '', '<a class="icon-button back-button" href="#demos" title="กลับ" aria-label="กลับ">←</a>')}
        <section class="loading-card" role="status">
          <div class="spinner" aria-hidden="true"></div>
          <p>กำลังโหลดข้อมูลบัญชีอย่างปลอดภัย...</p>
        </section>
      `;
    }

    const startDate = editRow ? round.start_date : todayISO();
    const endDate = editRow ? round.end_date : addDaysISO(todayISO(), 14);
    const renewalNo = editRow ? (round.renewal_no || 0) : renewRow ? (round.renewal_no || 0) + 1 : 0;
    const draftKey = demoDraftKey(editId, renewFromId);
    const draft = readDemoDraft(draftKey);
    const renewalStatus = renewRow ? getSystemStatusMeta('pending') : null;

    const baseValues = {
      company_name: company.company_name || '',
      contact_name: company.contact_name || '',
      contact_emails: company.contact_emails || [],
      status_id: renewalStatus?.id || getRoundStatusId(round),
      status: renewalStatus?.name || getRoundStatusName(round),
      responsible_person_id: getRoundResponsiblePersonId(round),
      start_date: startDate,
      end_date: endDate,
      renewal_no: renewalNo,
      modules: source?.modules.map((module) => module.id) || [],
      accounts: source?.accounts.length ? source.accounts : [{ login_email: '', password: '', note: '' }]
    };

    const values = {
      ...baseValues,
      ...(draft || {}),
      contact_emails: draft?.contact_emails || baseValues.contact_emails,
      modules: draft?.modules || baseValues.modules,
      accounts: draft?.accounts?.length
        ? draft.accounts.map((account, index) => ({
            ...account,
            password: baseValues.accounts[index]?.password || ''
          }))
        : baseValues.accounts
    };

    // A renewal is always created as pending. Do this after applying a draft so
    // an older draft cannot re-submit the status of the source round.
    if (renewRow && renewalStatus) {
      values.status_id = renewalStatus.id;
      values.status = renewalStatus.name;
    }

    const selectedModuleIds = values.modules || [];
    const accounts = values.accounts || [{ login_email: '', password: '', note: '' }];
    const responsibleOptions = State.responsiblePeople.filter((person) => person.is_active || person.id === values.responsible_person_id);

    return `
      ${renderTopbar(title, '', `
        <a class="icon-button back-button" href="#demos" title="กลับ" aria-label="กลับ">←</a>
      `)}
      ${draft ? `
        <div class="config-warning">
          กู้คืนข้อมูลร่างที่ยังไม่ได้บันทึกแล้ว ระบบไม่เก็บรหัสผ่านไว้ในข้อมูลร่าง กรุณาตรวจสอบรหัสผ่านก่อนบันทึก
          <button class="btn small ghost" type="button" data-action="draft-clear" data-draft-key="${escapeAttr(draftKey)}">ล้างข้อมูลร่าง</button>
        </div>
      ` : ''}
      ${!responsibleOptions.length ? `
        <div class="config-warning">ยังไม่มี master ผู้รับผิดชอบ กรุณาเพิ่มในหน้า ตั้งค่าระบบ → ผู้รับผิดชอบ ก่อนสร้างเดโม</div>
      ` : ''}
      ${renewRow && !renewalStatus ? `
        <div class="config-warning">ยังไม่ได้ตั้งค่าสถานะ “รอดำเนินการ” ใน Status Master จึงไม่สามารถสร้างรอบต่ออายุได้</div>
      ` : ''}
      <form data-action="demo-save" data-draft-key="${escapeAttr(draftKey)}" data-edit-id="${escapeAttr(editId || '')}" data-renew-from-id="${escapeAttr(renewFromId || '')}" class="grid demo-form">
        <section class="panel form-section">
          <div class="section-title"><h2>ข้อมูลบริษัท</h2></div>
          <div class="grid two">
            <div class="field">
              <label>ชื่อบริษัท <span class="required">*</span></label>
              <input class="input" name="company_name" list="company-list" value="${escapeAttr(values.company_name)}" maxlength="200" required>
              <datalist id="company-list">
                ${State.companies.map((item) => `<option value="${escapeAttr(item.company_name)}"></option>`).join('')}
              </datalist>
            </div>
            <div class="field">
              <label>ชื่อผู้ติดต่อ <span class="required">*</span></label>
              <input class="input" name="contact_name" value="${escapeAttr(values.contact_name)}" maxlength="200" required>
            </div>
          </div>
          <div class="field">
            <label>อีเมลผู้ติดต่อ <span class="required">*</span></label>
            ${renderChipInput('contact_emails', values.contact_emails || [], 'พิมพ์อีเมล แล้วกด Enter หรือกดบันทึกได้เลย')}
          </div>
        </section>

        <section class="panel form-section">
          <div class="section-title"><h2>ข้อมูลเดโม</h2></div>
          <div class="grid four">
            <div class="field">
              <label>สถานะ <span class="required">*</span></label>
              <select class="select" name="status_id" data-final-status-date ${renewRow ? 'disabled' : ''} required>
                ${getSelectableStatuses(values.status_id).map((status) => option(status.id, status.name, values.status_id)).join('')}
              </select>
              ${renewRow ? '<small class="field-hint">รอบต่ออายุจะเริ่มด้วยสถานะรอดำเนินการ</small>' : ''}
            </div>
            <div class="field">
              <label>ผู้รับผิดชอบ <span class="required">*</span></label>
              <select class="select" name="responsible_person_id" required>
                ${option('', 'เลือกผู้รับผิดชอบ', values.responsible_person_id)}
                ${responsibleOptions.map((person) => option(person.id, person.name, values.responsible_person_id)).join('')}
              </select>
            </div>
            <div class="field">
              <label>วันที่เริ่ม <span class="required">*</span></label>
              <input class="input" type="date" name="start_date" value="${escapeAttr(values.start_date)}" required>
            </div>
            <div class="field">
              <label>วันที่สิ้นสุด <span class="required">*</span></label>
              <input class="input" type="date" name="end_date" value="${escapeAttr(values.end_date)}" ${isFinalStatusValue(values.status_id) ? 'readonly' : ''} required>
            </div>
          </div>
          <input type="hidden" name="renewal_no" value="${escapeAttr(String(values.renewal_no || 0))}">
          <div class="field">
            <label>โมดูล <span class="required">*</span></label>
            <div class="module-grid">
              ${State.modules.filter((module) => module.is_active || selectedModuleIds.includes(module.id)).map((module) => `
                <label class="check-card">
                  <input type="checkbox" name="modules" value="${module.id}" ${selectedModuleIds.includes(module.id) ? 'checked' : ''}>
                  <span>${escapeHTML(module.name)}</span>
                  ${module.is_active ? '' : '<span class="badge pending">ปิดใช้งาน</span>'}
                </label>
              `).join('')}
            </div>
          </div>
        </section>

        <section class="panel form-section">
          <div class="section-title">
            <h2>บัญชีเดโม</h2>
            <button class="btn small secondary" data-action="account-add" type="button">+ เพิ่มบัญชี</button>
          </div>
          <div id="accounts-list" class="grid">
            ${accounts.map((account) => renderAccountRow(account)).join('')}
          </div>
        </section>
        <div class="actions form-actions">
          <button class="btn primary" type="submit">บันทึก</button>
          <a class="btn ghost" href="${editRow ? `#demos/${editId}` : '#demos'}">ยกเลิก</a>
        </div>
      </form>
    `;
  }

  function renderAccountRow(account = {}) {
    return `
      <div class="account-row" data-account-row>
        <div class="field">
          <label>อีเมลผู้ใช้งาน <span class="required">*</span></label>
          <input class="input" type="email" name="account_login_email" value="${escapeAttr(account.login_email || '')}" maxlength="320" required>
        </div>
        <div class="field">
          <label>รหัสผ่าน <span class="required">*</span></label>
          <input class="input" type="password" name="account_password" value="${escapeAttr(account.password || '')}" minlength="1" maxlength="256" required autocomplete="new-password">
        </div>
        <div class="field">
          <label>โน้ตบัญชี</label>
          <input class="input" name="account_note" value="${escapeAttr(account.note || '')}" maxlength="500">
        </div>
        <button class="btn danger" type="button" data-action="account-remove">ลบ</button>
      </div>
    `;
  }

  function renderDemoDetail(roundId) {
    const row = getDemoRow(roundId);
    if (!row) return renderNotFound();

    const companyLogs = State.activityLogs
      .filter((log) => log.company_id === row.company.id && isManualLog(log))
      .sort(compareActivityLogLatest);

    const history = getAllDemoRows()
      .filter((item) => item.company.id === row.company.id)
      .sort((a, b) => new Date(b.round.created_at || 0) - new Date(a.round.created_at || 0));

    return `
      ${renderTopbar(row.company.company_name, '', `
        <a class="icon-button back-button" href="#demos" title="กลับ" aria-label="กลับ">←</a>
        <a class="btn secondary" href="#demos/edit/${row.round.id}">แก้ไข</a>
        <a class="btn success" href="#demos/new/renew/${row.round.id}">ต่ออายุ</a>
        ${canShowFirstEmailAction(row) ? `<button class="btn primary" data-action="email-preview" data-id="${row.round.id}">ตัวอย่างอีเมล</button>` : ''}
        <button class="btn ghost" data-action="print">พิมพ์</button>
      `)}
      <section class="grid two">
        <div class="card">
          <div class="section-title"><h2>ข้อมูลบริษัท</h2></div>
          <dl class="kv">
            <dt>บริษัท</dt><dd>${escapeHTML(row.company.company_name)}</dd>
            <dt>ผู้ติดต่อ</dt><dd>${escapeHTML(row.company.contact_name)}</dd>
            <dt>อีเมลผู้ติดต่อ</dt><dd>${escapeHTML((row.company.contact_emails || []).join(', '))}</dd>
            <dt>บันทึกล่าสุด</dt><dd>${escapeHTML(row.latestLog?.message || '-')}</dd>
          </dl>
        </div>
        <div class="card">
          <div class="section-title"><h2>รอบเดโมปัจจุบัน</h2></div>
          <dl class="kv">
            <dt>สถานะ</dt><dd>${statusBadge(row.effectiveStatus)}</dd>
            <dt>ผู้รับผิดชอบ</dt><dd>${escapeHTML(displayName(row.responsible))}</dd>
            <dt>วันที่เริ่ม</dt><dd>${formatDate(row.round.start_date)}</dd>
            <dt>วันที่สิ้นสุด</dt><dd>${formatDate(row.round.end_date)}</dd>
            <dt>วันรอบนี้</dt><dd>${row.totalDays}</dd>
            <dt>วันคงเหลือ</dt><dd>${formatRemaining(row.remainingDays)}</dd>
            <dt>วันสะสมทั้งหมด</dt><dd>${row.accumulatedDays}</dd>
            <dt>โมดูล</dt><dd>${escapeHTML(row.modules.map((module) => module.name).join(', ') || '-')}</dd>
            <dt>ต่ออายุครั้งที่</dt><dd>${row.round.renewal_no || 0}</dd>
          </dl>
        </div>
      </section>

      <section class="grid two content-gap">
        <div class="card">
          <div class="section-title"><h2>บัญชีเดโม</h2></div>
          ${renderAccounts(row.accounts, row.round.id)}
        </div>
        <div class="card">
          <div class="section-title"><h2>ประวัติรอบเดโม</h2></div>
          ${history.length ? `
            <div class="timeline round-history">
              ${history.map((item) => {
                const isCurrentRound = item.round.id === row.round.id;
                return `
                  <div class="timeline-item round-history-item ${isCurrentRound ? 'current-round' : ''}">
                    <div class="timeline-date">
                      <span class="timeline-dot" aria-hidden="true"></span>
                      <span>${formatDate(item.round.created_at)}</span>
                    </div>
                    <div class="timeline-body round-card">
                      <div class="round-card-head">
                        <div class="round-title">
                          ${statusBadge(item.effectiveStatus)}
                          <strong>ต่ออายุครั้งที่ ${item.round.renewal_no || 0}</strong>
                        </div>
                        <a class="btn small ghost round-link" href="#demos/${item.round.id}" aria-label="ดูรอบเดโมนี้">ดูรอบนี้</a>
                      </div>
                      <p class="round-meta">${formatDate(item.round.start_date)} - ${formatDate(item.round.end_date)} · ${item.totalDays} วัน · ${item.modules.map((module) => escapeHTML(module.name)).join(', ') || '-'}</p>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : '<div class="empty soft-empty">ยังไม่มีประวัติรอบเดโม</div>'}
        </div>
      </section>

      <section class="card content-gap">
        <div class="section-title"><h2>บันทึกความคืบหน้าของบริษัท</h2></div>
        <form data-action="activity-add" data-company-id="${row.company.id}" data-round-id="${row.round.id}" class="log-form">
          <div class="field">
            <label>ข้อความบันทึก <span class="required">*</span></label>
            <textarea class="textarea activity-message-input" name="message" rows="4" maxlength="5000" placeholder="บันทึกความคืบหน้าของบริษัทนี้ กด Enter เพื่อขึ้นบรรทัดใหม่" required></textarea>
            <p class="muted small-text">กด Enter เพื่อขึ้นบรรทัดใหม่ และกดปุ่มเพิ่มบันทึกเพื่อบันทึกเท่านั้น</p>
          </div>
          <button class="btn primary" type="submit">เพิ่มบันทึก</button>
        </form>
        ${renderTimeline(companyLogs)}
      </section>
    `;
  }

  function renderAccounts(accounts, roundId) {
    if (!State.sensitiveAccountsByRound.has(roundId)) {
      return '<div class="empty" role="status">กำลังโหลดข้อมูลบัญชีอย่างปลอดภัย...</div>';
    }
    if (!accounts.length) return '<div class="empty">ไม่มีบัญชีเดโม</div>';

    return `
      <div class="grid account-cards">
        ${accounts.map((account) => `
          <div class="card">
            <strong>${escapeHTML(account.login_email)}</strong>
            <div class="actions account-actions">
              <span class="password-mask" data-password="${escapeAttr(account.password)}">••••••••</span>
              <button class="btn small ghost" data-action="password-toggle">ดู/ซ่อน</button>
              <button class="btn small ghost" data-action="copy" data-copy="${escapeAttr(account.login_email)}" title="คัดลอกอีเมล" aria-label="คัดลอกอีเมล">คัดลอกอีเมล</button>
              <button class="btn small ghost" data-action="copy" data-copy="${escapeAttr(account.password)}" title="คัดลอกรหัสผ่าน" aria-label="คัดลอกรหัสผ่าน">คัดลอกรหัสผ่าน</button>
            </div>
            ${account.note ? `<p class="muted">${escapeHTML(account.note)}</p>` : ''}
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderTimeline(logs) {
    if (!logs.length) return '<div class="empty soft-empty">ยังไม่มีบันทึกความคืบหน้า</div>';

    const latestId = logs[0]?.id;
    return `
      <div class="timeline activity-timeline">
        ${logs.map((log) => {
          const author = findProfile(log.created_by);
          const canEdit = canModifyLog(log, latestId);
          const disabledHint = 'แก้ไข/ลบได้เฉพาะบันทึกล่าสุดของบริษัทเท่านั้น';
          return `
            <div class="timeline-item">
              <div class="timeline-date">${formatDateTime(log.created_at)}</div>
              <div class="timeline-body">
                <div class="actions timeline-head">
                  <span class="timeline-author">
                    ${renderProfileAvatar(author, 'profile-avatar timeline-avatar')}
                    <span class="muted small-text">โดย ${escapeHTML(displayName(author))}</span>
                  </span>
                  <div class="actions">
                    <button class="btn small ghost" type="button" data-action="log-edit" data-id="${log.id}" ${canEdit ? '' : `disabled title="${disabledHint}" aria-label="${disabledHint}"`}>แก้ไข</button>
                    <button class="btn small danger" type="button" data-action="log-delete" data-id="${log.id}" ${canEdit ? '' : `disabled title="${disabledHint}" aria-label="${disabledHint}"`}>ลบ</button>
                  </div>
                </div>
                <p>${escapeHTML(log.message)}</p>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderAdmin() {
    return `
      ${renderTopbar('ตั้งค่าระบบ')}
      <section class="card">
        <div class="admin-tabs" role="tablist" aria-label="หมวดการตั้งค่าระบบ">
          ${adminTab('users', 'ผู้ใช้ระบบ')}
          ${adminTab('responsible', 'ผู้รับผิดชอบ')}
          ${adminTab('modules', 'โมดูล')}
          ${adminTab('statuses', 'สถานะ')}
          ${adminTab('templates', 'เทมเพลตอีเมล')}
          ${adminTab('settings', 'ตั้งค่าอีเมล')}
          ${adminTab('brand', 'แบรนด์ / โลโก้')}
        </div>
        ${State.adminTab === 'users' ? renderAdminUsers() : ''}
        ${State.adminTab === 'responsible' ? renderAdminResponsiblePeople() : ''}
        ${State.adminTab === 'modules' ? renderAdminModules() : ''}
        ${State.adminTab === 'statuses' ? renderAdminStatuses() : ''}
        ${State.adminTab === 'templates' ? renderAdminTemplates() : ''}
        ${State.adminTab === 'settings' ? renderAdminSettings() : ''}
        ${State.adminTab === 'brand' ? renderAdminBrandSettings() : ''}
      </section>
    `;
  }

  function adminTab(key, label) {
    return `<button class="admin-tab ${State.adminTab === key ? 'active' : ''}" type="button" role="tab" aria-selected="${State.adminTab === key}" data-action="admin-tab" data-tab="${key}">${escapeHTML(label)}</button>`;
  }

  function renderAdminUsers() {
    return `
      <div class="config-warning">
        การสร้างผู้ใช้และตั้งรหัสผ่านต้องทำใน Supabase Dashboard หรือ backend ที่เก็บ service_role ได้เท่านั้น
      </div>
      <p class="horizontal-scroll-hint">เลื่อนตารางซ้าย–ขวาเพื่อดูข้อมูลและปุ่มบันทึก</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>รูปโปรไฟล์</th>
              <th>อีเมล</th>
              <th>ชื่อที่แสดง</th>
              <th>สิทธิ์</th>
              <th>สถานะ</th>
              <th>การใช้งาน</th>
              <th>การจัดการ</th>
            </tr>
          </thead>
          <tbody>
            ${State.profiles.map((profile) => {
              const formId = `profile-${profile.id}`;
              const avatar = getProfileAvatarDataUri(profile);
              return `
                <tr>
                  <td>
                    <form data-action="admin-profile-save" id="${formId}">
                      <input type="hidden" name="id" value="${profile.id}">
                      <input type="hidden" name="avatar_data_uri" value="${escapeAttr(avatar)}">
                    </form>
                    <div class="avatar-admin-cell">
                      ${renderProfileAvatar(profile, 'profile-avatar admin-avatar-preview')}
                      <label class="btn small ghost avatar-upload-button">
                        เลือกรูป
                        <input class="visually-hidden" type="file" accept="image/png,image/jpeg,image/webp" data-avatar-input form="${formId}">
                      </label>
                      ${avatar ? `<button class="btn small danger" type="button" data-action="profile-avatar-clear" data-form-id="${formId}">ลบรูป</button>` : ''}
                      <div class="muted small-text" data-avatar-file-name>ไม่เกิน 300KB</div>
                    </div>
                  </td>
                  <td>${escapeHTML(profile.email)}</td>
                  <td>
                    <input class="input" name="full_name" value="${escapeAttr(profile.full_name || '')}" form="${formId}">
                  </td>
                  <td>
                    <select class="select" name="role" form="${formId}">
                      ${option('user', 'ผู้ใช้', profile.role)}
                      ${option('admin', 'ผู้ดูแล', profile.role)}
                    </select>
                  </td>
                  <td>
                    <select class="select" name="is_active" form="${formId}">
                      ${option('true', 'เปิดใช้งาน', String(Boolean(profile.is_active)))}
                      ${option('false', 'ปิดใช้งาน', String(Boolean(profile.is_active)))}
                    </select>
                  </td>
                  <td><button class="btn small primary" type="submit" form="${formId}">บันทึก</button></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderAdminResponsiblePeople() {
    return `
      <form data-action="admin-responsible-save" class="panel inline-form">
        <input type="hidden" name="id" value="">
        <div class="field">
          <label>ชื่อผู้รับผิดชอบ <span class="required">*</span></label>
          <input class="input" name="name" placeholder="เช่น คุณสมชาย" required>
        </div>
        <div class="field">
          <label>อีเมล <span class="required">*</span></label>
          <input class="input" type="email" name="email" placeholder="name@example.com" required>
        </div>
        <div class="field">
          <label>เบอร์โทร</label>
          <input class="input" name="phone" placeholder="08x-xxx-xxxx">
        </div>
        <button class="btn primary" type="submit">เพิ่มผู้รับผิดชอบ</button>
      </form>
      <div class="table-wrap content-gap">
        <table>
          <thead>
            <tr>
              <th>ชื่อ</th>
              <th>อีเมล</th>
              <th>เบอร์โทร</th>
              <th>สถานะ</th>
              <th>การใช้งาน</th>
              <th>การจัดการ</th>
            </tr>
          </thead>
          <tbody>
            ${State.responsiblePeople.map((person) => {
              const usageCount = getResponsibleUsageCount(person.id);
              const canDelete = usageCount === 0;
              return `
                <tr>
                  <td>
                    <form data-action="admin-responsible-save" id="responsible-${person.id}">
                      <input type="hidden" name="id" value="${person.id}">
                      <input class="input" name="name" value="${escapeAttr(person.name || '')}" required>
                    </form>
                  </td>
                  <td><input class="input" type="email" name="email" value="${escapeAttr(person.email || '')}" form="responsible-${person.id}" required></td>
                  <td><input class="input" name="phone" value="${escapeAttr(person.phone || '')}" form="responsible-${person.id}"></td>
                  <td>
                    <select class="select" name="is_active" form="responsible-${person.id}">
                      ${option('true', 'เปิดใช้งาน', String(Boolean(person.is_active)))}
                      ${option('false', 'ปิดใช้งาน', String(Boolean(person.is_active)))}
                    </select>
                  </td>
                  <td>${usageCount ? `${usageCount.toLocaleString('th-TH')} รายการ` : '<span class="muted">ยังไม่ถูกใช้</span>'}</td>
                  <td>
                    <div class="actions">
                      <button class="btn small primary" type="submit" form="responsible-${person.id}">บันทึก</button>
                      ${canDelete ? `<button class="btn small danger" type="button" data-action="admin-responsible-delete" data-id="${person.id}">ลบ</button>` : ''}
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderAdminModules() {
    return `
      <form data-action="admin-module-save" class="panel inline-form">
        <input type="hidden" name="id" value="">
        <div class="field">
          <label>ชื่อโมดูล <span class="required">*</span></label>
          <input class="input" name="name" placeholder="เช่น CRM" required>
        </div>
        <div class="field">
          <label>รายละเอียด</label>
          <input class="input" name="description" placeholder="คำอธิบายสั้น ๆ">
        </div>
        <div class="field">
          <label>ลำดับ</label>
          <input class="input" type="number" name="sort_order" value="100">
        </div>
        <button class="btn primary" type="submit">เพิ่มโมดูล</button>
      </form>
      <div class="table-wrap content-gap">
        <table>
          <thead>
            <tr>
              <th>ชื่อโมดูล</th>
              <th>รายละเอียด</th>
              <th>ลำดับ</th>
              <th>สถานะ</th>
              <th>การใช้งาน</th>
            </tr>
          </thead>
          <tbody>
            ${State.modules.map((module) => {
              const usageCount = getModuleUsageCount(module.id);
              const canDelete = usageCount === 0;
              return `
                <tr>
                  <td>
                    <form data-action="admin-module-save" id="module-${module.id}">
                      <input type="hidden" name="id" value="${module.id}">
                      <input class="input" name="name" value="${escapeAttr(module.name || '')}" required>
                    </form>
                  </td>
                  <td><input class="input" name="description" value="${escapeAttr(module.description || '')}" form="module-${module.id}"></td>
                  <td><input class="input" type="number" name="sort_order" value="${escapeAttr(String(module.sort_order ?? 100))}" form="module-${module.id}"></td>
                  <td>
                    <select class="select" name="is_active" form="module-${module.id}">
                      ${option('true', 'เปิดใช้งาน', String(Boolean(module.is_active)))}
                      ${option('false', 'ปิดใช้งาน', String(Boolean(module.is_active)))}
                    </select>
                  </td>
                  <td>${usageCount ? `${usageCount.toLocaleString('th-TH')} รายการ` : '<span class="muted">ยังไม่ถูกใช้</span>'}</td>
                  <td>
                    <div class="actions">
                      <button class="btn small primary" type="submit" form="module-${module.id}">บันทึก</button>
                      ${canDelete ? `<button class="btn small danger" type="button" data-action="admin-module-delete" data-id="${module.id}">ลบ</button>` : ''}
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }


  function renderAdminStatuses() {
    return `
      <div class="config-warning">
        สถานะที่ถูกใช้งานแล้วจะลบไม่ได้ แต่ยังเปลี่ยนชื่อ สี ลำดับ และสถานะเปิดใช้งานได้
      </div>
      <form data-action="admin-status-save" class="panel inline-form">
        <input type="hidden" name="id" value="">
        <div class="field">
          <label>ชื่อสถานะ <span class="required">*</span></label>
          <input class="input" name="name" placeholder="เช่น รอติดตามผล" required>
        </div>
        <div class="field">
          <label>สี</label>
          <input class="input color-input" type="color" name="color" value="#2563eb">
        </div>
        <div class="field">
          <label>ลำดับ</label>
          <input class="input" type="number" name="sort_order" value="100">
        </div>
        <label class="check-card status-check">
          <input type="checkbox" name="is_final">
          เป็นสถานะจบงาน
        </label>
        <button class="btn primary" type="submit">เพิ่มสถานะ</button>
      </form>
      <div class="table-wrap content-gap">
        <table>
          <thead>
            <tr>
              <th>สี</th>
              <th>ชื่อสถานะ</th>
              <th>ลำดับ</th>
              <th>เปิดใช้งาน</th>
              <th>สถานะจบงาน</th>
              <th>การใช้งาน</th>
              <th>การจัดการ</th>
            </tr>
          </thead>
          <tbody>
            ${State.demoStatuses.map((status) => {
              const usageCount = getStatusUsageCount(status.id);
              const canDelete = usageCount === 0;
              const formId = `status-${status.id}`;
              return `
                <tr>
                  <td>
                    <input class="input color-input" type="color" name="color" value="${escapeAttr(normalizeStatusColor(status.color))}" form="${formId}">
                  </td>
                  <td>
                    <form data-action="admin-status-save" id="${formId}">
                      <input type="hidden" name="id" value="${escapeAttr(status.id)}">
                      <input class="input" name="name" value="${escapeAttr(status.name)}" required>
                    </form>
                    ${status.system_key ? `<div class="muted small-text">System: ${escapeHTML(status.system_key)}</div>` : ''}
                  </td>
                  <td><input class="input" type="number" name="sort_order" value="${escapeAttr(String(status.sort_order ?? 100))}" form="${formId}"></td>
                  <td>
                    <select class="select" name="is_active" form="${formId}">
                      ${option('true', 'เปิดใช้งาน', String(Boolean(status.is_active)))}
                      ${option('false', 'ปิดใช้งาน', String(Boolean(status.is_active)))}
                    </select>
                  </td>
                  <td>
                    <select class="select" name="is_final" form="${formId}">
                      ${option('true', 'ใช่', String(Boolean(status.is_final)))}
                      ${option('false', 'ไม่ใช่', String(Boolean(status.is_final)))}
                    </select>
                  </td>
                  <td>${usageCount ? `${usageCount.toLocaleString('th-TH')} รายการ` : '<span class="muted">ยังไม่ถูกใช้</span>'}</td>
                  <td>
                    <div class="actions">
                      <button class="btn small primary" type="submit" form="${formId}">บันทึก</button>
                      ${canDelete ? `<button class="btn small danger" type="button" data-action="admin-status-delete" data-id="${escapeAttr(status.id)}">ลบ</button>` : ''}
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderAdminTemplates() {
    return `
      <div class="grid two">
        ${State.emailTemplates.map((template) => `
          <form data-action="admin-template-save" class="panel form-section">
            <div class="section-title">
              <h2>${escapeHTML(template.name || template.template_key)}</h2>
              <button class="btn small ghost" data-action="admin-template-reset" data-key="${escapeAttr(template.template_key)}" type="button">คืนค่าเริ่มต้น</button>
            </div>
            <input type="hidden" name="id" value="${template.id}">
            <div class="field">
              <label>หัวข้ออีเมล <span class="required">*</span></label>
              <input class="input" name="subject" maxlength="300" value="${escapeAttr(template.subject || '')}" required>
            </div>
            <div class="field">
              <label>เนื้อหาอีเมล <span class="required">*</span></label>
              <textarea class="textarea" name="body" rows="14" maxlength="20000" required>${escapeHTML(template.body || '')}</textarea>
            </div>
            <button class="btn primary" type="submit">บันทึกเทมเพลต</button>
          </form>
        `).join('')}
      </div>
    `;
  }

  function renderAdminSettings() {
    const fixedCc = State.settings.fixed_cc_emails || [];
    const appsScriptUrl = State.settings.apps_script_url || APP_CONFIG.APPS_SCRIPT_URL || '';

    return `
      <form data-action="admin-setting-save" class="grid">
        <div class="field">
          <label>อีเมล CC ประจำ</label>
          ${renderChipInput('fixed_cc_emails', Array.isArray(fixedCc) ? fixedCc : [], 'พิมพ์อีเมล แล้วกด Enter หรือกดบันทึกได้เลย')}
        </div>
        <div class="field">
          <label>Google Apps Script Web App URL</label>
          <input class="input" type="url" name="apps_script_url" maxlength="500" value="${escapeAttr(appsScriptUrl)}" placeholder="https://script.google.com/macros/s/.../exec">
        </div>
        <button class="btn primary" type="submit">บันทึกการตั้งค่า</button>
      </form>
    `;
  }


  function renderAdminBrandSettings() {
    const customLogo = getCustomBrandLogo();
    const previewLogo = getBrandLogoDataUri();

    return `
      <form data-action="admin-brand-save" class="grid brand-settings">
        <div class="brand-preview-card">
          <div class="brand-preview-logo">
            <img data-logo-preview src="${previewLogo}" alt="DEMO CRM Logo">
          </div>
          <div class="brand-preview-info">
            <h2>โลโก้ระบบ</h2>
            <p>อัปโหลดโลโก้สำหรับแสดงในแถบบนของเว็บ รองรับ PNG, JPG, WebP ขนาดไม่เกิน 300KB</p>
            <span class="badge ${customLogo ? 'active' : 'pending'}">${customLogo ? 'ใช้โลโก้ที่อัปโหลด' : 'ใช้โลโก้เริ่มต้น'}</span>
          </div>
        </div>

        <div class="field">
          <label>เลือกไฟล์โลโก้</label>
          <input class="input" type="file" accept="image/png,image/jpeg,image/webp" data-logo-input>
          <input type="hidden" name="brand_logo_data_uri" value="${escapeAttr(customLogo || '')}">
          <p class="muted small-text" data-logo-file-name>ไฟล์ที่เลือกจะแสดง preview ก่อนบันทึก</p>
        </div>

        <div class="actions">
          <button class="btn primary" type="submit">บันทึกโลโก้</button>
          <button class="btn ghost" type="button" data-action="brand-logo-reset">คืนค่าโลโก้เริ่มต้น</button>
        </div>
      </form>
    `;
  }

  function renderForbidden() {
    return `
      ${renderTopbar('ไม่มีสิทธิ์เข้าใช้งาน')}
      <section class="card empty">กรุณาติดต่อผู้ดูแลระบบ</section>
    `;
  }

  function renderNotFound() {
    return `
      ${renderTopbar('ไม่พบหน้า')}
      <section class="card empty"><a class="icon-button back-button" href="#dashboard" title="กลับแดชบอร์ด" aria-label="กลับแดชบอร์ด">←</a></section>
    `;
  }

  async function saveDemoForm(form) {
    const editId = form.dataset.editId || '';
    const renewFromId = form.dataset.renewFromId || '';
    const contactEmails = getChipValues(form, 'contact_emails', { commitPending: true });
    const selectedModules = $$('input[name="modules"]:checked', form).map((input) => input.value);
    const accounts = collectDemoAccounts(form);

    validateDemoForm(form, contactEmails, selectedModules, accounts);

    const renewalStatus = renewFromId ? getSystemStatusMeta('pending') : null;
    if (renewFromId && !renewalStatus) {
      throw new Error('ยังไม่ได้ตั้งค่าสถานะ “รอดำเนินการ” ใน Status Master');
    }
    const statusId = renewalStatus?.id || form.status_id.value;
    const statusMeta = getStatusMetaById(statusId);
    if (!statusMeta) throw new Error('กรุณาเลือกสถานะที่ถูกต้อง');
    const sourceRow = editId
      ? getDemoRow(editId)
      : renewFromId
        ? getDemoRow(renewFromId)
        : null;
    const mode = editId ? 'edit' : renewFromId ? 'renew' : 'create';
    const effectiveEndDate = isFinalStatusMeta(statusMeta) ? todayISO() : form.end_date.value;

    const { data, error } = await State.sb.rpc('save_demo_round_transaction', {
      p_mode: mode,
      p_round_id: editId || null,
      p_renew_from_round_id: renewFromId || null,
      p_company_id: sourceRow?.company?.id || null,
      p_company_name: form.company_name.value.trim(),
      p_contact_name: form.contact_name.value.trim(),
      p_contact_emails: contactEmails,
      p_status_id: statusId,
      p_responsible_person_id: form.responsible_person_id.value,
      p_start_date: form.start_date.value,
      p_end_date: effectiveEndDate,
      p_renewal_no: Number(form.renewal_no.value || 0),
      p_module_ids: selectedModules,
      p_accounts: accounts,
      p_expected_updated_at: sourceRow?.round?.updated_at || null,
      p_expected_company_updated_at: sourceRow?.company?.updated_at || null
    });
    if (error) throw demoSaveError(error);
    if (!data?.ok || !data.round_id) throw new Error('บันทึกเดโมไม่สำเร็จ กรุณาลองใหม่');

    const roundId = data.round_id;
    State.sensitiveAccountsByRound.delete(editId || renewFromId || roundId);

    clearDemoDraft(form.dataset.draftKey || '');
    await loadAllData();
    toast('บันทึกเดโมสำเร็จ', 'success');
    location.hash = `#demos/${roundId}`;
  }

  function collectDemoAccounts(form, { includeEmpty = false } = {}) {
    const rows = $$('[data-account-row]', form);
    let accounts = rows.map((row) => ({
      login_email: $('[name="account_login_email"]', row)?.value.trim() || '',
      password: $('[name="account_password"]', row)?.value || '',
      note: $('[name="account_note"]', row)?.value.trim() || ''
    }));

    if (!accounts.length) {
      const emails = $$('[name="account_login_email"]', form);
      const passwords = $$('[name="account_password"]', form);
      const notes = $$('[name="account_note"]', form);
      const length = Math.max(emails.length, passwords.length, notes.length);

      accounts = Array.from({ length }, (_item, index) => ({
        login_email: emails[index]?.value.trim() || '',
        password: passwords[index]?.value || '',
        note: notes[index]?.value.trim() || ''
      }));
    }

    return accounts
      .map((account) => ({
        login_email: account.login_email,
        password: account.password,
        note: account.note || null
      }))
      .filter((account) => includeEmpty || account.login_email || account.password || account.note);
  }

  function validateDemoForm(form, emails, modules, accounts) {
    const companyName = form.company_name.value.trim();
    const contactName = form.contact_name.value.trim();
    if (!companyName) throw new Error('กรุณากรอกชื่อบริษัท');
    if (companyName.length > 200) throw new Error('ชื่อบริษัทยาวเกิน 200 ตัวอักษร');
    if (!contactName) throw new Error('กรุณากรอกชื่อผู้ติดต่อ');
    if (contactName.length > 200) throw new Error('ชื่อผู้ติดต่อยาวเกิน 200 ตัวอักษร');
    if (!emails.length) throw new Error('กรุณาเพิ่มอีเมลผู้ติดต่ออย่างน้อย 1 รายการ');
    const invalidEmails = emails.filter((email) => !isEmail(email));
    if (invalidEmails.length) throw new Error(`รูปแบบอีเมลไม่ถูกต้อง: ${invalidEmails.join(', ')}`);
    if (!form.responsible_person_id.value) throw new Error('กรุณาเลือกผู้รับผิดชอบ');
    if (!modules.length) throw new Error('กรุณาเลือกโมดูลอย่างน้อย 1 รายการ');
    if (!accounts.length) throw new Error('กรุณาเพิ่มบัญชีเดโมอย่างน้อย 1 รายการ');
    for (const account of accounts) {
      if (!isEmail(account.login_email || '')) throw new Error(`อีเมลบัญชีเดโมไม่ถูกต้อง: ${account.login_email || '-'}`);
      if (!account.password) throw new Error(`กรุณากรอกรหัสผ่านของ ${account.login_email}`);
      if (account.login_email.length > 320) throw new Error(`อีเมลบัญชีเดโมยาวเกิน 320 ตัวอักษร: ${account.login_email}`);
      if (account.password.length > 256) throw new Error(`รหัสผ่านของ ${account.login_email} ยาวเกิน 256 ตัวอักษร`);
      if ((account.note || '').length > 500) throw new Error(`โน้ตของ ${account.login_email} ยาวเกิน 500 ตัวอักษร`);
    }
    const statusMeta = getStatusMetaById(form.status_id.value);
    const effectiveEndDate = isFinalStatusMeta(statusMeta) ? todayISO() : form.end_date.value;
    if (effectiveEndDate < form.start_date.value) throw new Error('วันที่สิ้นสุดต้องไม่ก่อนวันที่เริ่ม');
  }

  async function closeDemoRound(roundId) {
    const row = getDemoRow(roundId);
    if (!row) {
      toast('ไม่พบรายการเดโม', 'error');
      return;
    }

    if (!canCloseDemoRound(row)) {
      toast('ปิดได้เฉพาะรายการที่ถึงวันสิ้นสุดแล้วและยังไม่ปิดรายการ', 'warning');
      return;
    }

    if (!await confirmAction({ title: 'ปิดรายการเดโม?', message: `รายการของ ${row.company.company_name} จะถูกปิดและไม่สามารถกลับมาเป็นเดโมที่ใช้งานได้`, confirmLabel: 'ปิดรายการ', tone: 'warning' })) return;

    const { data, error } = await State.sb.rpc('close_demo_round_transaction', {
      p_round_id: roundId,
      p_expected_updated_at: row.round.updated_at || null
    });
    if (error) throw demoSaveError(error);
    if (!data?.ok) throw new Error('ปิดรายการไม่สำเร็จ กรุณาลองใหม่');

    await loadAllData();
    render();
    toast('ปิดรายการแล้ว', 'success');
  }

  async function addActivityLog(form) {
    const message = form.message.value.trim();
    if (!message) throw new Error('กรุณากรอกรายละเอียดบันทึก');
    if (message.length > 5000) throw new Error('รายละเอียดบันทึกยาวเกิน 5,000 ตัวอักษร');

    await insertActivityLog({
      company_id: form.dataset.companyId,
      demo_round_id: form.dataset.roundId,
      message
    });

    form.reset();
    await loadAllData();
    render();
    toast('เพิ่มบันทึกแล้ว', 'success');
  }

  async function insertActivityLog(payload) {
    const { error } = await State.sb.from('activity_logs').insert({
      log_type: payload.log_type || DEFAULT_LOG_TYPE,
      source: payload.source || 'manual',
      ...payload,
      created_by: State.profile.id
    });
    if (error) throw error;
  }

  async function editLog(id) {
    const log = State.activityLogs.find((item) => item.id === id);
    if (!log) return;

    if (!canModifyLog(log)) {
      toast('แก้ไขได้เฉพาะบันทึกล่าสุดของบริษัทเท่านั้น', 'error');
      return;
    }

    showModal(`
      <header>
        <div>
          <strong>แก้ไขบันทึก</strong>
          <div class="muted small-text">แก้ไขได้เฉพาะบันทึกล่าสุดของบริษัท</div>
        </div>
        <button class="btn small ghost" type="button" data-action="modal-close">ปิด</button>
      </header>
      <form data-action="log-edit-save">
        <main class="grid">
          <input type="hidden" name="id" value="${escapeAttr(log.id)}">
          <div class="field">
            <label>ข้อความบันทึก <span class="required">*</span></label>
            <textarea class="textarea activity-message-input" name="message" rows="6" maxlength="5000" required>${escapeHTML(log.message)}</textarea>
            <p class="muted small-text">กด Enter เพื่อขึ้นบรรทัดใหม่</p>
          </div>
        </main>
        <footer>
          <button class="btn ghost" type="button" data-action="modal-close">ยกเลิก</button>
          <button class="btn primary" type="submit">บันทึกการแก้ไข</button>
        </footer>
      </form>
    `);
  }

  async function saveLogEdit(form) {
    const id = form.id.value;
    const log = State.activityLogs.find((item) => item.id === id);
    if (!log) throw new Error('ไม่พบบันทึกที่ต้องการแก้ไข');

    if (!canModifyLog(log)) {
      throw new Error('แก้ไขได้เฉพาะบันทึกล่าสุดของบริษัทเท่านั้น');
    }

    const message = form.message.value.trim();
    if (!message) throw new Error('ข้อความบันทึกห้ามว่าง');
    if (message.length > 5000) throw new Error('ข้อความบันทึกยาวเกิน 5,000 ตัวอักษร');

    const { error } = await State.sb.rpc('update_latest_activity_log_message', {
      log_id: id,
      new_message: message
    });
    if (error) throw activityLogMutationError(error);

    closeModal();
    await loadAllData();
    render();
    toast('แก้ไขบันทึกแล้ว', 'success');
  }

  async function deleteLog(id) {
    const log = State.activityLogs.find((item) => item.id === id);
    if (!log) return;

    if (!canModifyLog(log)) {
      toast('ลบได้เฉพาะบันทึกล่าสุดของบริษัทเท่านั้น', 'error');
      return;
    }

    if (!await confirmAction({ title: 'ลบบันทึก?', message: 'การลบบันทึกนี้ไม่สามารถย้อนกลับได้', confirmLabel: 'ลบบันทึก' })) return;

    const { error } = await State.sb.rpc('soft_delete_latest_activity_log', {
      log_id: id
    });
    if (error) throw activityLogMutationError(error);

    await loadAllData();
    render();
    toast('ลบบันทึกแล้ว', 'success');
  }

  async function hardDeleteDemo(roundId) {
    const row = getDemoRow(roundId);
    if (!row) return;
    if (!canHardDelete(row)) {
      toast('ไม่มีสิทธิ์ลบรายการนี้', 'error');
      return;
    }

    const warning = [
      `ลบเดโมของ ${row.company.company_name} แบบถาวรหรือไม่?`,
      '',
      'ระบบจะลบรอบเดโม บัญชี โมดูล บันทึก อีเมล และการแจ้งเตือนที่เกี่ยวข้อง',
      'การดำเนินการนี้ไม่สามารถย้อนกลับได้'
    ].join('\n');
    if (!await confirmAction({ title: 'ลบเดโมถาวร?', message: warning, confirmLabel: 'ลบถาวร', tone: 'danger' })) return;

    const { data, error } = await State.sb.rpc('hard_delete_demo_round', {
      p_round_id: roundId
    });
    if (error) throw hardDeleteDemoError(error);
    if (!data?.ok) throw new Error('ลบรายการไม่สำเร็จ กรุณาลองใหม่อีกครั้ง');

    await loadAllData();
    render();
    toast(
      data.company_deleted
        ? 'ลบเดโมและข้อมูลบริษัทที่ไม่มีรอบอื่นแล้ว'
        : 'ลบเดโมและข้อมูลที่เกี่ยวข้องแล้ว',
      'success'
    );
  }

  function getReminderReviewRows() {
    const urgentRows = getDemoRows().filter((row) => !row.isFinalStatus && row.remainingDays >= 0 && row.remainingDays <= 3);
    const dueTodayRows = urgentRows.filter((row) => row.remainingDays === 3);
    const alreadySentRows = dueTodayRows.filter((row) => Boolean(row.round.reminder_email_sent_at));
    const missingRecipientRows = dueTodayRows.filter((row) => !row.round.reminder_email_sent_at && !(row.company.contact_emails || []).length);
    const readyRows = dueTodayRows.filter((row) => !row.round.reminder_email_sent_at && (row.company.contact_emails || []).length);
    return {
      urgentRows,
      dueTodayRows,
      alreadySentRows,
      missingRecipientRows,
      readyRows,
      lateRows: urgentRows.filter((row) => row.remainingDays < 3)
    };
  }

  function openReminderReview() {
    const reminderRows = getReminderReviewRows();
    const dueRows = reminderRows.readyRows;
    const fixedCc = Array.isArray(State.settings.fixed_cc_emails) ? State.settings.fixed_cc_emails : [];
    const breakdown = `งานใกล้หมดอายุ ≤3 วัน ${reminderRows.urgentRows.length} · ถึงรอบส่งวันนี้ (เหลือ 3 วัน) ${reminderRows.dueTodayRows.length} · ส่งแล้ว ${reminderRows.alreadySentRows.length} · เหลือน้อยกว่า 3 วัน ${reminderRows.lateRows.length} (ไม่ส่งย้อนหลัง)`;
    const excluded = reminderRows.missingRecipientRows.length
      ? `<div class="reminder-review-excluded">ไม่ส่ง ${reminderRows.missingRecipientRows.length} รายการ เพราะไม่มีอีเมลผู้ติดต่อ</div>`
      : '';
    showModal(`<header><div><strong>ตรวจสอบอีเมลเตือนก่อนส่ง</strong><div class="muted small-text">${breakdown}</div></div><button class="btn small ghost" data-action="modal-close">ปิด</button></header><main class="grid">${dueRows.length ? `<div class="reminder-review-summary">พร้อมส่ง ${dueRows.length} รายการ · To: อีเมลติดต่อบริษัท · CC: ผู้รับผิดชอบ${fixedCc.length ? ` + Fixed CC ${fixedCc.length}` : ''}</div>${excluded}<div class="reminder-review-list">${dueRows.map((row) => `<a href="#demos/${row.round.id}" data-action="modal-close"><strong>${escapeHTML(row.company.company_name)}</strong><span>${escapeHTML((row.company.contact_emails || []).join(', '))}</span></a>`).join('')}</div>` : `<div class="empty"><strong>วันนี้ไม่มีอีเมลเตือนที่พร้อมส่ง</strong><span>${escapeHTML(breakdown)}</span>${excluded}</div>`}</main><footer>${dueRows.length ? '<button class="btn ghost" data-action="modal-close">ยกเลิก</button><button class="btn warning" data-action="run-reminder-check">ยืนยันส่งอีเมล</button>' : '<button class="btn primary" data-action="modal-close">ปิด</button>'}</footer>`);
  }

  function openEmailPreview(roundId, type = 'first_demo_email') {
    const row = getDemoRow(roundId);
    if (!row) return toast('ไม่พบรอบเดโม', 'error');
    if (type === 'first_demo_email' && !canShowFirstEmailAction(row)) {
      toast('อีเมลแจ้งข้อมูลเดโมถูกส่งแล้ว', 'warning');
      return;
    }

    const tpl = getTemplate(type);
    const rendered = renderEmail(row, tpl);
    const responsibleEmail = row.responsible?.email ? [row.responsible.email] : [];
    const fixedCc = Array.isArray(State.settings.fixed_cc_emails) ? State.settings.fixed_cc_emails : [];
    const cc = unique([...responsibleEmail, ...fixedCc].filter(Boolean));

    showModal(`
      <header>
        <div>
          <strong>ตัวอย่างอีเมล</strong>
          <div class="muted small-text">${escapeHTML(tpl.name || type)}</div>
        </div>
        <button class="btn small ghost" data-action="modal-close">ปิด</button>
      </header>
      <main class="grid">
        <div><strong>ถึง:</strong> ${escapeHTML((row.company.contact_emails || []).join(', '))}</div>
        <div><strong>สำเนาถึง:</strong> ${escapeHTML(cc.join(', ') || '-')}</div>
        <div><strong>หัวข้อ:</strong> ${escapeHTML(rendered.subject)}</div>
        <div class="email-preview">${escapeHTML(rendered.body)}</div>
      </main>
      <footer>
        <button class="btn ghost" data-action="modal-close">ยกเลิก</button>
        <button class="btn primary" data-action="email-send" data-id="${roundId}" data-type="${escapeAttr(type)}">ส่งอีเมล</button>
      </footer>
    `);
  }

  function getAppsScriptEndpoint() {
    const endpoint = String(State.settings.apps_script_url || APP_CONFIG.APPS_SCRIPT_URL || '').trim();
    if (!endpoint) {
      throw new Error('ยังไม่ได้ตั้ง Google Apps Script Web App URL ในตั้งค่าระบบ');
    }

    let url;
    try {
      url = new URL(endpoint);
    } catch {
      throw new Error('Google Apps Script Web App URL ไม่ถูกต้อง');
    }

    if (
      url.protocol !== 'https:'
      || url.hostname !== 'script.google.com'
      || !/^\/macros\/s\/[^/]+\/exec$/.test(url.pathname)
    ) {
      throw new Error('อนุญาตเฉพาะ URL รูปแบบ https://script.google.com/macros/s/.../exec');
    }
    return url.toString();
  }

  function buildEmailLogPayload(row, type) {
    const tpl = getTemplate(type);
    const rendered = renderEmail(row, tpl);
    const responsibleEmail = row.responsible?.email ? [row.responsible.email] : [];
    const fixedCc = Array.isArray(State.settings.fixed_cc_emails) ? State.settings.fixed_cc_emails : [];
    const cc = unique([...responsibleEmail, ...fixedCc].filter(Boolean));
    return {
      template: tpl,
      payload: {
        demo_round_id: row.round.id,
        email_type: type,
        to_emails: row.company.contact_emails || [],
        cc_emails: cc,
        subject: rendered.subject,
        body: rendered.body,
        sent_status: 'queued',
        sent_by: State.profile.id,
        sent_at: null,
        error_message: null,
        idempotency_key: `demo-crm:${row.round.id}:${type}`
      }
    };
  }

  async function queueEmailOnce(row, type) {
    const email = buildEmailLogPayload(row, type);
    let { data, error } = await State.sb
      .from('email_logs')
      .insert(email.payload)
      .select('id,sent_status,sent_at,error_message,idempotency_key')
      .single();

    if (error && String(error.code || '') !== '23505') throw error;

    if (error) {
      const existing = await State.sb
        .from('email_logs')
        .select('id,sent_status,sent_at,error_message,idempotency_key')
        .eq('idempotency_key', email.payload.idempotency_key)
        .single();
      if (existing.error) throw existing.error;
      data = existing.data;

      if (data.sent_status !== 'sent' && !data.sent_at) {
        const refreshed = await State.sb
          .from('email_logs')
          .update(email.payload)
          .eq('id', data.id)
          .select('id,sent_status,sent_at,error_message,idempotency_key')
          .single();
        if (refreshed.error) {
          if (refreshed.error.code === 'PGRST116') {
            throw new Error('ไม่สามารถปรับปรุงคิวอีเมลเดิมได้ รายการอาจถูกเปลี่ยนแปลงหรือคุณไม่มีสิทธิ์แก้ไข กรุณารีเฟรชและติดต่อผู้สร้างรายการหรือผู้ดูแลระบบ');
          }
          throw refreshed.error;
        }
        data = refreshed.data;
      }
    }

    return { log: data, template: email.template };
  }

  async function dispatchEmailLog(emailLogId, endpoint) {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 30000);
    let response;
    try {
      response = await fetch(endpoint, {
      method: 'POST',
      mode: 'cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      signal: controller.signal,
      body: JSON.stringify({
        email_log_id: emailLogId,
        access_token: State.session?.access_token || '',
        app_version: APP_VERSION
      })
      });
    } catch (error) {
      if (error?.name === 'AbortError') {
        throw new Error('ระบบส่งอีเมลตอบกลับเกิน 30 วินาที กรุณาลองใหม่ภายหลัง');
      }
      throw error;
    } finally {
      window.clearTimeout(timeoutId);
    }
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.ok === false || result.sent !== true) {
      throw new Error(result.error || `Apps Script HTTP ${response.status}`);
    }
    return result;
  }

  async function markRoundEmailSent(roundId, type) {
    const field = type === 'expiry_reminder_email'
      ? 'reminder_email_sent_at'
      : 'first_email_sent_at';
    const { error } = await State.sb
      .from('demo_rounds')
      .update({ [field]: new Date().toISOString() })
      .eq('id', roundId);
    if (error) throw error;
  }

  async function sendPreviewEmail(roundId, type = 'first_demo_email') {
    const endpoint = getAppsScriptEndpoint();
    await ensureSensitiveAccounts(roundId);
    const row = getDemoRow(roundId);
    if (!row) return;
    if (type === 'first_demo_email' && !canShowFirstEmailAction(row)) {
      toast('อีเมลแจ้งข้อมูลเดโมถูกส่งแล้ว', 'warning');
      return;
    }

    const queued = await queueEmailOnce(row, type);
    const alreadySent = queued.log.sent_status === 'sent' || Boolean(queued.log.sent_at);
    if (!alreadySent) {
      await dispatchEmailLog(queued.log.id, endpoint);
    }
    await markRoundEmailSent(row.round.id, type);

    const auditSaved = await insertActivityLog({
      company_id: row.company.id,
      demo_round_id: row.round.id,
      log_type: 'ส่งอีเมล',
      source: 'system',
      message: alreadySent
        ? `ตรวจพบว่าอีเมล ${queued.template.name || type} ถูกส่งแล้ว จึงไม่ส่งซ้ำ`
        : `ส่งอีเมล ${queued.template.name || type} แล้ว`
    }).then(() => true).catch((error) => {
      console.error('Email sent but activity log failed', error);
      return false;
    });

    closeModal();
    await loadAllData();
    render();
    toast(
      `${alreadySent ? 'อีเมลถูกส่งไปแล้ว ระบบไม่ได้ส่งซ้ำ' : 'ส่งอีเมลสำเร็จ'}${auditSaved ? '' : ' แต่บันทึก Activity Log ไม่สำเร็จ'}`,
      auditSaved ? 'success' : 'warning'
    );
  }

  async function queueReminderEmails() {
    const endpoint = getAppsScriptEndpoint();
    const dueRows = getReminderReviewRows().readyRows;

    if (!dueRows.length) {
      toast('ไม่มีรายการที่ต้องส่งอีเมลเตือนวันนี้', 'success');
      return;
    }

    let sentCount = 0;
    let alreadySentCount = 0;
    const failures = [];

    for (const row of dueRows) {
      try {
        await ensureSensitiveAccounts(row.round.id);
        const refreshedRow = getDemoRow(row.round.id);
        const queued = await queueEmailOnce(refreshedRow, 'expiry_reminder_email');
        const alreadySent = queued.log.sent_status === 'sent' || Boolean(queued.log.sent_at);
        if (!alreadySent) {
          await dispatchEmailLog(queued.log.id, endpoint);
          sentCount += 1;
        } else {
          alreadySentCount += 1;
        }
        await markRoundEmailSent(row.round.id, 'expiry_reminder_email');
        await insertActivityLog({
          company_id: row.company.id,
          demo_round_id: row.round.id,
          log_type: 'ส่งอีเมล',
          source: 'system',
          message: alreadySent
            ? 'ตรวจพบว่าอีเมลเตือน 3 วันถูกส่งแล้ว จึงไม่ส่งซ้ำ'
            : 'ส่งอีเมลเตือนก่อนหมดอายุ 3 วันแล้ว'
        }).catch((error) => console.error('Reminder activity log failed', error));
      } catch (error) {
        failures.push(`${row.company.company_name}: ${safeError(error)}`);
      }
    }

    await loadAllData();
    render();
    if (failures.length) {
      toast(`ส่งสำเร็จ ${sentCount} รายการ, เคยส่งแล้ว ${alreadySentCount} รายการ, ไม่สำเร็จ ${failures.length} รายการ`, 'warning');
      console.error('Reminder failures', failures);
    } else {
      toast(`ส่งอีเมลเตือนสำเร็จ ${sentCount} รายการ${alreadySentCount ? ` · ไม่ส่งซ้ำ ${alreadySentCount} รายการ` : ''}`, 'success');
    }
  }

  async function saveResponsiblePerson(form) {
    const id = form.id.value;
    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim() || null,
      is_active: form.is_active ? form.is_active.value === 'true' : true,
      updated_at: new Date().toISOString()
    };

    if (!payload.name) throw new Error('กรุณากรอกชื่อผู้รับผิดชอบ');
    if (!isEmail(payload.email)) throw new Error('อีเมลผู้รับผิดชอบไม่ถูกต้อง');

    const query = id
      ? State.sb.from('responsible_people').update(payload).eq('id', id)
      : State.sb.from('responsible_people').insert(payload);

    const { error } = await query;
    if (error) throw error;

    form.reset();
    await loadAllData();
    render();
    toast('บันทึกผู้รับผิดชอบแล้ว', 'success');
  }

  async function toggleResponsiblePerson(id, isActive) {
    const { error } = await State.sb.from('responsible_people').update({
      is_active: !isActive,
      updated_at: new Date().toISOString()
    }).eq('id', id);
    if (error) throw error;
    await loadAllData();
    render();
    toast('อัปเดตผู้รับผิดชอบแล้ว', 'success');
  }

  
  async function deleteResponsiblePerson(id) {
    const person = State.responsiblePeople.find((item) => item.id === id);
    if (!person) return;

    const usageCount = getResponsibleUsageCount(id);
    if (usageCount > 0) {
      toast('ลบไม่ได้ เพราะผู้รับผิดชอบนี้ถูกใช้งานอยู่', 'error');
      return;
    }

    if (!await confirmAction({ title: 'ลบผู้รับผิดชอบ?', message: `ลบ ${person.name} ออกจากระบบหรือไม่?`, confirmLabel: 'ลบผู้รับผิดชอบ' })) return;

    const { error } = await State.sb.from('responsible_people').delete().eq('id', id);
    if (error) throw error;

    await loadAllData();
    render();
    toast('ลบผู้รับผิดชอบแล้ว', 'success');
  }

  function getResponsibleUsageCount(personId) {
    return State.rounds.filter((round) => getRoundResponsiblePersonId(round) === personId).length;
  }

async function saveModule(form) {
    const id = form.id.value;
    const payload = {
      name: form.name.value.trim(),
      description: form.description?.value.trim() || null,
      sort_order: Number(form.sort_order?.value || 100),
      is_active: form.is_active ? form.is_active.value === 'true' : true,
      updated_at: new Date().toISOString()
    };

    if (!payload.name) throw new Error('กรุณากรอกชื่อโมดูล');

    const query = id
      ? State.sb.from('modules').update(payload).eq('id', id)
      : State.sb.from('modules').insert(payload);

    const { error } = await query;
    if (error) throw error;

    form.reset();
    await loadAllData();
    render();
    toast('บันทึกโมดูลแล้ว', 'success');
  }

  async function toggleModule(id, isActive) {
    const { error } = await State.sb.from('modules').update({
      is_active: !isActive,
      updated_at: new Date().toISOString()
    }).eq('id', id);
    if (error) throw error;
    await loadAllData();
    render();
    toast('อัปเดตโมดูลแล้ว', 'success');
  }


  async function deleteModule(id) {
    const module = State.modules.find((item) => item.id === id);
    if (!module) return;

    const usageCount = getModuleUsageCount(id);
    if (usageCount > 0) {
      toast('ลบไม่ได้ เพราะโมดูลนี้ถูกใช้งานอยู่', 'error');
      return;
    }

    if (!await confirmAction({ title: 'ลบโมดูล?', message: `ลบ ${module.name} ออกจากระบบหรือไม่?`, confirmLabel: 'ลบโมดูล' })) return;

    const { error } = await State.sb.from('modules').delete().eq('id', id);
    if (error) throw error;

    await loadAllData();
    render();
    toast('ลบโมดูลแล้ว', 'success');
  }

  function getModuleUsageCount(moduleId) {
    return State.roundModules.filter((item) => item.module_id === moduleId).length;
  }

  function getStatusUsageCount(statusId) {
    if (!statusId) return 0;
    return State.rounds.filter((round) => String(round.status_id || '') === String(statusId)).length;
  }

  async function saveDemoStatus(form) {
    const id = form.id?.value || '';
    const payload = {
      name: form.name.value.trim(),
      color: normalizeStatusColor(form.color?.value || '#2563eb'),
      sort_order: Number(form.sort_order?.value || 100),
      is_active: form.is_active ? form.is_active.value === 'true' : true,
      is_final: form.is_final
        ? (form.is_final.type === 'checkbox' ? form.is_final.checked : form.is_final.value === 'true')
        : false,
      updated_at: new Date().toISOString()
    };

    if (!payload.name) throw new Error('กรุณากรอกชื่อสถานะ');

    const duplicate = State.demoStatuses.find((status) =>
      normalize(status.name) === normalize(payload.name) && String(status.id) !== String(id)
    );
    if (duplicate) throw new Error('มีสถานะชื่อนี้อยู่แล้ว');

    const query = id
      ? State.sb.from('demo_statuses').update(payload).eq('id', id)
      : State.sb.from('demo_statuses').insert(payload);

    const { error } = await query;
    if (error) throw error;

    form.reset();
    await loadAllData();
    render();
    toast('บันทึกสถานะแล้ว', 'success');
  }

  async function deleteDemoStatus(id) {
    const status = getStatusMetaById(id);
    if (!status) return;

    const usageCount = getStatusUsageCount(id);
    if (usageCount > 0) {
      toast('ลบไม่ได้ เพราะสถานะนี้ถูกใช้งานอยู่', 'error');
      return;
    }

    if (!await confirmAction({ title: 'ลบสถานะ?', message: `ลบสถานะ ${status.name} ออกจากระบบหรือไม่?`, confirmLabel: 'ลบสถานะ' })) return;

    const { error } = await State.sb.from('demo_statuses').delete().eq('id', id);
    if (error) throw error;

    await loadAllData();
    render();
    toast('ลบสถานะแล้ว', 'success');
  }

  async function saveProfileAdmin(form) {
    const id = form.id.value;
    const fullName = form.full_name.value.trim();
    const role = form.role.value;
    const isActive = form.is_active.value === 'true';
    const avatarDataUri = form.avatar_data_uri?.value.trim() || '';

    if (avatarDataUri && !isValidLogoDataUri(avatarDataUri)) {
      throw new Error('รูปโปรไฟล์ไม่ถูกต้อง รองรับเฉพาะ PNG, JPG หรือ WebP');
    }

    if (avatarDataUri && avatarDataUri.length > 420000) {
      throw new Error('รูปโปรไฟล์ใหญ่เกินไป กรุณาเลือกไฟล์ไม่เกิน 300KB');
    }

    const { error } = await State.sb.from('profiles').update({
      full_name: fullName,
      role,
      is_active: isActive,
      avatar_data_uri: avatarDataUri || null
    }).eq('id', id);
    if (error) throw error;

    await loadAllData();
    render();
    toast('บันทึกผู้ใช้แล้ว', 'success');
  }

  async function saveEmailTemplate(form) {
    const { error } = await State.sb.from('email_templates').update({
      subject: form.subject.value,
      body: form.body.value,
      updated_by: State.profile.id,
      updated_at: new Date().toISOString()
    }).eq('id', form.id.value);
    if (error) throw error;

    await loadAllData();
    render();
    toast('บันทึกเทมเพลตแล้ว', 'success');
  }

  async function resetTemplate(key) {
    const defaults = defaultTemplates();
    const tpl = defaults[key];
    if (!tpl) return;

    const { error } = await State.sb.from('email_templates').update({
      subject: tpl.subject,
      body: tpl.body,
      updated_by: State.profile.id,
      updated_at: new Date().toISOString()
    }).eq('template_key', key);
    if (error) throw error;

    await loadAllData();
    render();
    toast('คืนค่าเทมเพลตแล้ว', 'success');
  }


  async function saveBrandSettings(form) {
    const logoValue = form.brand_logo_data_uri?.value.trim() || '';
    if (logoValue && !isValidLogoDataUri(logoValue)) {
      throw new Error('ไฟล์โลโก้ไม่ถูกต้อง รองรับเฉพาะ PNG, JPG หรือ WebP');
    }

    if (logoValue && logoValue.length > 420000) {
      throw new Error('ไฟล์โลโก้ใหญ่เกินไป กรุณาเลือกไฟล์ไม่เกิน 300KB');
    }

    const { error } = await State.sb.from('settings').upsert({
      key: 'brand_logo_data_uri',
      value: logoValue,
      updated_by: State.profile.id
    }, { onConflict: 'key' });

    if (error) throw error;

    cacheBrandLogo(logoValue);
    syncBrandAssets();
    await loadAllData();
    render();
    toast('บันทึกโลโก้แล้ว', 'success');
  }

  async function resetBrandLogo() {
    if (!await confirmAction({ title: 'คืนค่าโลโก้เริ่มต้น?', message: 'โลโก้ที่อัปโหลดไว้จะถูกแทนที่ด้วยโลโก้เริ่มต้น', confirmLabel: 'คืนค่า', tone: 'warning' })) return;

    const { error } = await State.sb.from('settings').upsert({
      key: 'brand_logo_data_uri',
      value: '',
      updated_by: State.profile.id
    }, { onConflict: 'key' });

    if (error) throw error;

    cacheBrandLogo('');
    syncBrandAssets();
    await loadAllData();
    render();
    toast('คืนค่าโลโก้เริ่มต้นแล้ว', 'success');
  }

  async function previewLogoUpload(input) {
    const file = input.files?.[0];
    if (!file) return;

    const allowed = ['image/png', 'image/jpeg', 'image/webp'];
    if (!allowed.includes(file.type)) {
      input.value = '';
      toast('รองรับเฉพาะ PNG, JPG หรือ WebP', 'warning');
      return;
    }

    if (file.size > 300 * 1024) {
      input.value = '';
      toast('ไฟล์โลโก้ต้องไม่เกิน 300KB', 'warning');
      return;
    }

    const dataUri = await readFileAsDataURL(file);
    const form = input.closest('form');
    const hidden = form?.querySelector('[name="brand_logo_data_uri"]');
    const preview = form?.querySelector('[data-logo-preview]');
    const fileName = form?.querySelector('[data-logo-file-name]');

    if (hidden) hidden.value = dataUri;
    if (preview) preview.src = dataUri;
    if (fileName) fileName.textContent = `${file.name} · ${(file.size / 1024).toFixed(1)} KB`;
  }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('อ่านไฟล์ไม่สำเร็จ'));
      reader.readAsDataURL(file);
    });
  }

  async function saveSettings(form) {
    const fixedCc = getChipValues(form, 'fixed_cc_emails');
    const invalid = fixedCc.filter((email) => !isEmail(email));
    if (invalid.length) throw new Error(`อีเมล CC ไม่ถูกต้อง: ${invalid.join(', ')}`);

    const appsScriptUrl = form.apps_script_url.value.trim();
    if (appsScriptUrl) {
      const originalSettings = State.settings;
      try {
        State.settings = { ...State.settings, apps_script_url: appsScriptUrl };
        getAppsScriptEndpoint();
      } finally {
        State.settings = originalSettings;
      }
    }

    const rows = [
      { key: 'fixed_cc_emails', value: fixedCc, updated_by: State.profile.id },
      { key: 'apps_script_url', value: appsScriptUrl, updated_by: State.profile.id }
    ];

    const { error } = await State.sb.from('settings').upsert(rows, { onConflict: 'key' });
    if (error) throw error;

    await loadAllData();
    render();
    toast('บันทึกการตั้งค่าแล้ว', 'success');
  }

  function resetDashboardPages() {
    State.dashboardPages = {
      near7: 1,
      expired: 1,
      latest: 1,
      customers: 1
    };
  }

  function changePage(button) {
    const scope = button.dataset.pageScope;
    const key = button.dataset.pageKey || '';
    const page = Math.max(1, Number(button.dataset.page || 1));

    if (scope === 'dashboard') {
      State.dashboardPages[key] = page;
    } else if (scope === 'demo') {
      State.demoPage = page;
    } else if (scope === 'report') {
      State.reportPage = page;
    }

    render();
  }

  function paginateRows(rows, page, pageSize) {
    const totalRows = rows.length;
    const totalPages = Math.max(1, Math.ceil(totalRows / pageSize));
    const safePage = Math.min(Math.max(Number(page) || 1, 1), totalPages);
    const start = (safePage - 1) * pageSize;

    return {
      rows: rows.slice(start, start + pageSize),
      page: safePage,
      totalPages,
      totalRows
    };
  }

  function renderPagination(scope, key, page, totalPages, totalRows) {
    if (totalPages <= 1) {
      return `<div class="pagination-summary">${totalRows.toLocaleString('th-TH')} รายการ</div>`;
    }

    const prevPage = Math.max(1, page - 1);
    const nextPage = Math.min(totalPages, page + 1);
    const pages = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);

    for (let current = start; current <= end; current += 1) {
      pages.push(current);
    }

    return `
      <div class="pagination">
        <span class="pagination-summary">${totalRows.toLocaleString('th-TH')} รายการ · หน้า ${page.toLocaleString('th-TH')} / ${totalPages.toLocaleString('th-TH')}</span>
        <div class="pagination-buttons">
          <button class="btn small ghost" data-action="page-change" data-page-scope="${escapeAttr(scope)}" data-page-key="${escapeAttr(key)}" data-page="${prevPage}" ${page <= 1 ? 'disabled' : ''}>ก่อนหน้า</button>
          ${pages.map((item) => `
            <button class="btn small ${item === page ? 'primary' : 'ghost'}" data-action="page-change" data-page-scope="${escapeAttr(scope)}" data-page-key="${escapeAttr(key)}" data-page="${item}">
              ${item.toLocaleString('th-TH')}
            </button>
          `).join('')}
          <button class="btn small ghost" data-action="page-change" data-page-scope="${escapeAttr(scope)}" data-page-key="${escapeAttr(key)}" data-page="${nextPage}" ${page >= totalPages ? 'disabled' : ''}>ถัดไป</button>
        </div>
      </div>
    `;
  }

  function getAllDemoRows() {
    if (State.demoRowsCache?.revision === State.dataRevision) {
      return State.demoRowsCache.rows;
    }

    const accumulatedDaysByCompany = new Map();
    const companyById = new Map(State.companies.map((item) => [item.id, item]));
    const moduleById = new Map(State.modules.map((item) => [item.id, item]));
    const responsibleById = new Map(State.responsiblePeople.map((item) => [item.id, item]));
    const profileById = new Map(State.profiles.map((item) => [item.id, item]));
    const moduleIdsByRound = new Map();
    const accountsByRound = new Map();
    const logsByCompany = new Map();

    for (const round of State.rounds) {
      if (!round?.company_id) continue;
      const roundDays = Math.max(daysBetween(round.start_date, round.end_date) + 1, 0);
      accumulatedDaysByCompany.set(
        round.company_id,
        (accumulatedDaysByCompany.get(round.company_id) || 0) + roundDays
      );
    }

    for (const link of State.roundModules) {
      if (!moduleIdsByRound.has(link.demo_round_id)) moduleIdsByRound.set(link.demo_round_id, []);
      moduleIdsByRound.get(link.demo_round_id).push(link.module_id);
    }

    for (const account of State.accounts) {
      if (!accountsByRound.has(account.demo_round_id)) accountsByRound.set(account.demo_round_id, []);
      accountsByRound.get(account.demo_round_id).push(account);
    }

    for (const log of State.activityLogs) {
      if (!isManualLog(log)) continue;
      if (!logsByCompany.has(log.company_id)) logsByCompany.set(log.company_id, []);
      logsByCompany.get(log.company_id).push(log);
    }
    for (const logs of logsByCompany.values()) {
      logs.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
    }

    const rows = State.rounds
      .map((round) => {
        const company = companyById.get(round.company_id);
        if (!company) return null;

        const modules = (moduleIdsByRound.get(round.id) || [])
          .map((moduleId) => moduleById.get(moduleId))
          .filter(Boolean);
        const accounts = accountsByRound.get(round.id) || [];
        const responsible = responsibleById.get(round.responsible_person_id)
          || profileById.get(round.responsible_user_id)
          || null;
        const logs = logsByCompany.get(company.id) || [];
        const statusMeta = getComputedStatusMeta(round);
        const effectiveStatus = statusMeta?.name || computeStatus(round);
        const effectiveStatusId = statusMeta?.id || round.status_id || '';
        const statusSystemKey = statusMeta?.system_key || null;
        const isFinalStatus = isFinalStatusMeta(statusMeta);
        const totalDays = Math.max(daysBetween(round.start_date, round.end_date) + 1, 0);
        const remainingDays = daysBetween(todayISO(), round.end_date);
        const accumulatedDays = accumulatedDaysByCompany.get(company.id) || totalDays;

        return {
          company,
          round,
          modules,
          accounts,
          responsible,
          latestLog: logs[0] || null,
          statusMeta,
          effectiveStatus,
          effectiveStatusId,
          statusSystemKey,
          isFinalStatus,
          totalDays,
          accumulatedDays,
          remainingDays
        };
      })
      .filter(Boolean);

    State.demoRowsCache = { revision: State.dataRevision, rows };
    return rows;
  }

  function getDemoRows() {
    if (State.latestDemoRowsCache?.revision === State.dataRevision) {
      return State.latestDemoRowsCache.rows;
    }

    const latestByCompany = new Map();

    for (const row of getAllDemoRows()) {
      const current = latestByCompany.get(row.company.id);
      if (!current || compareRoundLatest(row, current) < 0) {
        latestByCompany.set(row.company.id, row);
      }
    }

    const rows = [...latestByCompany.values()];
    State.latestDemoRowsCache = { revision: State.dataRevision, rows };
    return rows;
  }

  function compareRoundLatest(a, b) {
    const renewalA = Number(a.round.renewal_no || 0);
    const renewalB = Number(b.round.renewal_no || 0);
    if (renewalA !== renewalB) return renewalB - renewalA;

    const endA = new Date(`${a.round.end_date || '1970-01-01'}T00:00:00`).getTime();
    const endB = new Date(`${b.round.end_date || '1970-01-01'}T00:00:00`).getTime();
    if (endA !== endB) return endB - endA;

    const startA = new Date(`${a.round.start_date || '1970-01-01'}T00:00:00`).getTime();
    const startB = new Date(`${b.round.start_date || '1970-01-01'}T00:00:00`).getTime();
    if (startA !== startB) return startB - startA;

    const dateA = new Date(a.round.created_at || a.round.updated_at || 0).getTime();
    const dateB = new Date(b.round.created_at || b.round.updated_at || 0).getTime();
    return dateB - dateA;
  }

  function getFilteredRows() {
    const search = normalize(State.filters.search);
    let rows = getDemoRows().filter((row) => {
      const haystack = normalize([
        row.company.company_name,
        row.company.contact_name,
        ...(row.company.contact_emails || []),
        row.effectiveStatus,
        displayName(row.responsible),
        row.responsible?.email,
        row.responsible?.phone,
        ...row.modules.map((module) => module.name),
        ...row.accounts.map((account) => account.login_email),
        row.latestLog?.message
      ].filter(Boolean).join(' '));

      if (search && !haystack.includes(search)) return false;
      if (State.filters.status && row.effectiveStatusId !== State.filters.status && row.effectiveStatus !== State.filters.status) return false;
      if (State.filters.responsible && row.round.responsible_person_id !== State.filters.responsible) return false;
      if (State.filters.module && !row.modules.some((module) => module.id === State.filters.module)) return false;
      if (State.filters.nearOnly && !(row.remainingDays >= 0 && row.remainingDays <= 7 && !row.isFinalStatus)) return false;
      if (State.filters.attention === 'near3' && !(row.remainingDays >= 0 && row.remainingDays <= 3 && !row.isFinalStatus)) return false;
      if (State.filters.attention === 'expired' && !(row.statusSystemKey === 'expired' || row.effectiveStatus === STATUS.EXPIRED)) return false;
      if (State.filters.attention === 'active' && row.effectiveStatus !== STATUS.ACTIVE) return false;
      return true;
    });

    rows = sortRows(rows, State.filters.sort);
    return rows;
  }

  function sortRows(rows, sortKey) {
    const cloned = [...rows];
    const compareText = (a, b) => String(a || '').localeCompare(String(b || ''), 'th');
    const compareDate = (a, b) => new Date(a || 0) - new Date(b || 0);

    switch (sortKey) {
      case 'created_desc':
        return cloned.sort((a, b) => compareDate(b.round.created_at, a.round.created_at));
      case 'start_asc':
        return cloned.sort((a, b) => compareDate(a.round.start_date, b.round.start_date));
      case 'end_asc':
        return cloned.sort((a, b) => compareDate(a.round.end_date, b.round.end_date));
      case 'remaining_asc':
        return cloned.sort((a, b) => a.remainingDays - b.remainingDays);
      case 'company_asc':
        return cloned.sort((a, b) => compareText(a.company.company_name, b.company.company_name));
      case 'status_asc':
        return cloned.sort((a, b) => compareText(a.effectiveStatus, b.effectiveStatus));
      case 'updated_desc':
      default:
        return cloned.sort((a, b) => compareDate(b.round.updated_at, a.round.updated_at));
    }
  }

  function getDemoRow(roundId) {
    return getAllDemoRows().find((row) => row.round.id === roundId);
  }

  function countByModule(rows) {
    const counts = {};
    for (const row of rows) {
      for (const module of row.modules) {
        counts[module.name] = (counts[module.name] || 0) + 1;
      }
    }
    return counts;
  }

  function barChart(counts, totalCount = 0) {
    const entries = Object.entries(counts || {}).sort((a, b) => b[1] - a[1]);
    if (!entries.length) return '<div class="empty">ไม่มีข้อมูล</div>';

    const denominator = Math.max(Number(totalCount) || 0, 1);
    return `
      <div class="bar-list" style="margin-top:14px">
        ${entries.map(([label, value]) => {
          const percent = Math.max(0, Math.min(100, Math.round((Number(value || 0) / denominator) * 100)));
          return `
            <div class="bar-row">
              <div class="bar-label" title="${escapeAttr(label)}">${escapeHTML(label)}</div>
              <div class="bar-track" title="${value} จาก ${denominator}">
                <div class="bar-fill" style="--w:${percent}%"></div>
              </div>
              <strong>${value}</strong>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }


  function getCompanyReportRows() {
    return getDemoRows()
      .map((row) => {
        const latestLog = getLatestCompanyLog(row.company.id);

        return {
          ...row,
          latestLog,
          latestLogAt: latestLog?.created_at || '',
          hasManualLog: Boolean(latestLog)
        };
      })
      .sort((a, b) => {
        if (a.hasManualLog !== b.hasManualLog) return a.hasManualLog ? -1 : 1;

        if (a.hasManualLog && b.hasManualLog) {
          const dateA = new Date(a.latestLogAt || 0).getTime();
          const dateB = new Date(b.latestLogAt || 0).getTime();
          if (dateA !== dateB) return dateB - dateA;
        }

        return String(a.company.company_name || '').localeCompare(String(b.company.company_name || ''), 'th');
      });
  }

  function getFilteredCompanyReportRows() {
    const search = normalize(State.reportSearch);
    const rows = getCompanyReportRows();

    if (!search) return rows;

    return rows.filter((row) => {
      const haystack = normalize([
        row.company.company_name,
        row.company.contact_name,
        ...(row.company.contact_emails || []),
        displayName(row.responsible),
        row.responsible?.email,
        row.responsible?.phone,
        row.effectiveStatus,
        ...row.modules.map((module) => module.name),
        row.latestLog?.message,
        row.latestLog?.log_type
      ].filter(Boolean).join(' '));

      return haystack.includes(search);
    });
  }

  function getLatestCompanyLog(companyId) {
    return State.activityLogs
      .filter((log) => log.company_id === companyId && isManualLog(log))
      .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))[0] || null;
  }

  async function exportCompanyReportRows() {
    const rows = getFilteredCompanyReportRows();
    const data = rows.map((row) => ({
      'ชื่อบริษัท': row.company.company_name,
      'ชื่อผู้ติดต่อ': row.company.contact_name || '',
      'อีเมลผู้ติดต่อ': (row.company.contact_emails || []).join(', '),
      'สถานะปัจจุบัน': row.effectiveStatus,
      'ผู้รับผิดชอบ': displayName(row.responsible),
      'อีเมลผู้รับผิดชอบ': row.responsible?.email || '',
      'เบอร์ผู้รับผิดชอบ': row.responsible?.phone || '',
      'วันที่เริ่มเดโมล่าสุด': formatDate(row.round.start_date),
      'วันที่สิ้นสุดเดโมล่าสุด': formatDate(row.round.end_date),
      'โมดูล': row.modules.map((module) => module.name).join(', '),
      'จำนวนครั้งที่ต่ออายุ': row.round.renewal_no || 0,
      'บันทึกล่าสุด': row.latestLog?.message || '',
      'วันที่บันทึกล่าสุด': row.latestLog ? formatDateTime(row.latestLog.created_at) : '',
      'ผู้บันทึกล่าสุด': displayName(findProfile(row.latestLog?.created_by))
    }));

    const filename = `demo-crm-company-report-${todayISO()}.xlsx`;

    await ensureXlsx();
    if (window.XLSX) {
      const wb = window.XLSX.utils.book_new();
      const ws = window.XLSX.utils.json_to_sheet(data);
      window.XLSX.utils.book_append_sheet(wb, ws, 'Company Report');
      window.XLSX.writeFile(wb, filename);
      return;
    }

    downloadText(filename.replace('.xlsx', '.csv'), toCSV(data), 'text/csv;charset=utf-8');
  }


  async function exportDemoRows(forceAll = false) {
    const filtered = hasActiveDemoFilters();
    const rows = forceAll
      ? getDemoRows()
      : filtered
        ? getFilteredRows()
        : sortRows(getDemoRows(), State.filters.sort);

    const data = rows.map((row) => ({
      'ชื่อบริษัท': row.company.company_name,
      'ชื่อผู้ติดต่อ': row.company.contact_name,
      'อีเมลผู้ติดต่อ': (row.company.contact_emails || []).join(', '),
      'สถานะ': row.effectiveStatus,
      'ผู้รับผิดชอบ': displayName(row.responsible),
      'วันที่เริ่ม': formatDate(row.round.start_date),
      'วันที่สิ้นสุด': formatDate(row.round.end_date),
      'วันรอบนี้': row.totalDays,
      'จำนวนวันคงเหลือ': Math.max(row.remainingDays, 0),
      'วันสะสมทั้งหมด': row.accumulatedDays,
      'โมดูล': row.modules.map((m) => m.name).join(', '),
      'บัญชีเดโม': row.accounts.map((a) => a.login_email).join(', '),
      'จำนวนครั้งที่ต่ออายุ': row.round.renewal_no || 0,
      'วันที่ส่งอีเมลครั้งแรก': row.round.first_email_sent_at ? formatDateTime(row.round.first_email_sent_at) : '',
      'วันที่ส่งอีเมลเตือน': row.round.reminder_email_sent_at ? formatDateTime(row.round.reminder_email_sent_at) : '',
      'วันที่สร้างรายการ': row.round.created_at ? formatDateTime(row.round.created_at) : '',
      'วันที่แก้ไขล่าสุด': row.round.updated_at ? formatDateTime(row.round.updated_at) : '',
      'บันทึกล่าสุด': row.latestLog?.message || ''
    }));

    const filename = `demo-crm-report-${filtered ? 'filtered' : 'all'}-${todayISO()}.xlsx`;

    await ensureXlsx();
    if (window.XLSX) {
      const wb = window.XLSX.utils.book_new();
      const ws = window.XLSX.utils.json_to_sheet(data);
      window.XLSX.utils.book_append_sheet(wb, ws, 'Demo CRM');
      window.XLSX.writeFile(wb, filename);
      return;
    }

    downloadText(filename.replace('.xlsx', '.csv'), toCSV(data), 'text/csv;charset=utf-8');
  }

  async function ensureXlsx() {
    if (window.XLSX) return;
    if (!window.DemoCrmVendorLoader) {
      throw new Error('ไม่พบตัวโหลดไฟล์ Excel กรุณารีเฟรชหน้าเว็บ');
    }
    try {
      await window.DemoCrmVendorLoader.load('xlsx');
    } catch (error) {
      console.warn('XLSX unavailable; falling back to CSV', error);
      toast('โหลดตัวสร้าง Excel ไม่สำเร็จ จึงส่งออกเป็น CSV แทน', 'warning');
    }
  }

  function hasActiveDemoFilters() {
    return Boolean(
      normalize(State.filters.search) ||
      State.filters.status ||
      State.filters.responsible ||
      State.filters.module ||
      State.filters.nearOnly
    );
  }

  function toCSV(rows) {
    if (!rows.length) return '';
    const headers = Object.keys(rows[0]);
    const quote = (value) => {
      let text = String(value ?? '');
      if (/^[=+\-@]/.test(text)) text = `'${text}`;
      return `"${text.replace(/"/g, '""')}"`;
    };
    return [headers.map(quote).join(','), ...rows.map((row) => headers.map((h) => quote(row[h])).join(','))].join('\n');
  }

  function downloadText(filename, text, type) {
    const payload = /csv/i.test(type) ? `\uFEFF${text}` : text;
    const blob = new Blob([payload], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function renderEmail(row, template) {
    const accounts = row.accounts.map((acc, index) => {
      return `${index + 1}. อีเมล: ${acc.login_email}\n   รหัสผ่าน: ${acc.password}${acc.note ? `\n   หมายเหตุ: ${acc.note}` : ''}`;
    }).join('\n\n');

    const vars = {
      company_name: row.company.company_name,
      contact_name: row.company.contact_name,
      modules: row.modules.map((m) => m.name).join(', '),
      start_date: formatDate(row.round.start_date),
      end_date: formatDate(row.round.end_date),
      total_days: String(row.totalDays),
      remaining_days: String(Math.max(row.remainingDays, 0)),
      demo_accounts: accounts,
      responsible_name: displayName(row.responsible),
      responsible_email: row.responsible?.email || '',
      note: row.latestLog?.message || '-'
    };

    const replaceVars = (text) => String(text || '').replace(/\{\{(.*?)\}\}/g, (_match, key) => {
      return vars[String(key).trim()] ?? '';
    });

    return {
      subject: replaceVars(template.subject),
      body: replaceVars(template.body)
    };
  }

  function getTemplate(key) {
    const tpl = State.emailTemplates.find((item) => item.template_key === key);
    if (tpl) return tpl;
    return { template_key: key, ...defaultTemplates()[key] };
  }

  function defaultTemplates() {
    return {
      first_demo_email: {
        name: 'ส่งข้อมูล Demo ครั้งแรก',
        subject: 'แจ้งข้อมูลสำหรับทดลองใช้งานระบบ Demo',
        body: `เรียนคุณ {{contact_name}}

ทางทีมงานขอแจ้งข้อมูลสำหรับทดลองใช้งานระบบ Demo ของบริษัท {{company_name}} ตามรายละเอียดด้านล่าง

บริษัท: {{company_name}}
โมดูลที่เปิดให้ทดลองใช้งาน: {{modules}}
วันที่เริ่มใช้งาน: {{start_date}}
วันที่สิ้นสุดการทดลองใช้งาน: {{end_date}}
ระยะเวลาทดลองใช้งาน: {{total_days}} วัน

ข้อมูลบัญชีสำหรับเข้าใช้งาน:

{{demo_accounts}}

หมายเหตุเพิ่มเติม:
{{note}}

หากพบปัญหาในการเข้าใช้งาน หรือต้องการสอบถามข้อมูลเพิ่มเติม สามารถติดต่อทีมงานได้ทางอีเมลฉบับนี้

ขอบคุณครับ/ค่ะ
ทีม Customer Support`
      },
      expiry_reminder_email: {
        name: 'เตือนก่อน Demo หมดอายุ',
        subject: 'แจ้งเตือน Demo ใกล้หมดอายุ',
        body: `เรียนคุณ {{contact_name}}

ทางทีมงานขอแจ้งเตือนว่า Demo ของบริษัท {{company_name}} จะหมดอายุในวันที่ {{end_date}}

รายละเอียด Demo:

บริษัท: {{company_name}}
โมดูลที่ทดลองใช้งาน: {{modules}}
วันที่เริ่มใช้งาน: {{start_date}}
วันที่สิ้นสุดการทดลองใช้งาน: {{end_date}}
จำนวนวันที่เหลือ: {{remaining_days}} วัน

หากต้องการต่ออายุ Demo หรือต้องการสอบถามข้อมูลเพิ่มเติม สามารถติดต่อกลับทีมงานได้ทางอีเมลฉบับนี้

ขอบคุณครับ/ค่ะ
ทีม Customer Support`
      }
    };
  }

  function demoDraftKey(editId = '', renewFromId = '') {
    const userId = State.session?.user?.id || 'anonymous';
    if (editId) return `${DEMO_DRAFT_PREFIX}${userId}:edit:${editId}`;
    if (renewFromId) return `${DEMO_DRAFT_PREFIX}${userId}:renew:${renewFromId}`;
    return `${DEMO_DRAFT_PREFIX}${userId}:new`;
  }

  function readDemoDraft(key) {
    if (!key) return null;
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      return null;
    }
  }

  function clearDemoDraft(key) {
    if (!key) return;
    localStorage.removeItem(key);
  }

  function saveDemoDraftFromElement(element) {
    const form = element?.closest?.('form[data-action="demo-save"]');
    if (!form) return;
    saveDemoDraft(form);
  }

  function saveDemoDraft(form) {
    const key = form.dataset.draftKey;
    if (!key) return;

    try {
      localStorage.setItem(key, JSON.stringify(collectDemoDraft(form)));
    } catch (error) {
      console.warn('save draft skipped:', safeError(error));
    }
  }

  function collectDemoDraft(form) {
    return {
      company_name: form.company_name?.value || '',
      contact_name: form.contact_name?.value || '',
      contact_emails: getChipValues(form, 'contact_emails'),
      status_id: form.status_id?.value || getSystemStatusMeta('pending')?.id || '',
      status: getStatusMetaById(form.status_id?.value)?.name || STATUS.PENDING,
      responsible_person_id: form.responsible_person_id?.value || '',
      start_date: form.start_date?.value || todayISO(),
      end_date: form.end_date?.value || addDaysISO(todayISO(), 14),
      renewal_no: Number(form.renewal_no?.value || 0),
      modules: $$('input[name="modules"]:checked', form).map((input) => input.value),
      accounts: collectDemoAccounts(form, { includeEmpty: true }).map((account) => ({
        login_email: account.login_email,
        note: account.note || ''
      }))
    };
  }

  function renderChipInput(name, values = [], placeholder = '') {
    const safeValues = unique((values || []).filter(Boolean));
    return `
      <div class="chip-input" data-chip-name="${escapeAttr(name)}">
        ${safeValues.map((value) => renderChip(value)).join('')}
        <input data-chip-input type="text" placeholder="${escapeAttr(placeholder)}">
        <input type="hidden" name="${escapeAttr(name)}" value="${escapeAttr(JSON.stringify(safeValues))}">
      </div>
    `;
  }

  function renderChip(value) {
    return `
      <span class="chip" data-chip-value="${escapeAttr(value)}">
        ${escapeHTML(value)}
        <button type="button" data-action="chip-remove" aria-label="remove">×</button>
      </span>
    `;
  }

  function addChipFromInput(input) {
    try {
      commitPendingChipInput(input.closest('[data-chip-name]'), { source: 'enter' });
    } catch (error) {
      toast(safeError(error), 'warning');
    }
  }

  function commitPendingChipInput(wrapper, { source = 'save' } = {}) {
    if (!wrapper) return [];
    const input = $('[data-chip-input]', wrapper);
    const hidden = $('input[type="hidden"]', wrapper);
    const current = getChipValuesFromWrapper(wrapper);
    const rawValue = input?.value.trim().replace(/,$/, '') || '';

    if (!rawValue) {
      if (hidden) hidden.value = JSON.stringify(current);
      return current;
    }

    if (!isEmail(rawValue)) {
      const message = source === 'save'
        ? `อีเมลผู้ติดต่อไม่ถูกต้อง: ${rawValue}`
        : `อีเมลไม่ถูกต้อง: ${rawValue}`;
      throw new Error(message);
    }

    if (!current.includes(rawValue)) {
      input.insertAdjacentHTML('beforebegin', renderChip(rawValue));
      current.push(rawValue);
    }

    if (hidden) hidden.value = JSON.stringify(current);
    input.value = '';
    return current;
  }

  function removeChip(button) {
    const wrapper = button.closest('[data-chip-name]');
    const chip = button.closest('[data-chip-value]');
    chip?.remove();

    const hidden = $('input[type="hidden"]', wrapper);
    hidden.value = JSON.stringify(getChipValuesFromWrapper(wrapper));
  }

  function getChipValues(form, name, { commitPending = false } = {}) {
    const wrapper = form.querySelector(`[data-chip-name="${escapeCSSIdent(name)}"]`);
    if (!wrapper) return [];
    if (commitPending) return commitPendingChipInput(wrapper, { source: 'save' });
    return getChipValuesFromWrapper(wrapper);
  }

  function getChipValuesFromWrapper(wrapper) {
    return $$('.chip', wrapper).map((chip) => chip.dataset.chipValue).filter(Boolean);
  }

  function addAccountRow() {
    const list = $('#accounts-list');
    if (!list) return;
    list.insertAdjacentHTML('beforeend', renderAccountRow());
    bindAccessibleMarkup(list);
  }

  function togglePassword(button) {
    const mask = button.parentElement?.querySelector('[data-password]');
    if (!mask) return;
    const isShown = mask.dataset.shown === 'true';
    mask.textContent = isShown ? '••••••••' : mask.dataset.password;
    mask.dataset.shown = String(!isShown);
    mask.classList.toggle('password-mask', isShown);
  }

  function toggleLoginPassword(button) {
    const wrapper = button.closest('.input-with-icon');
    const input = wrapper?.querySelector('input[type="password"], input[type="text"]');
    if (!input) return;

    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    button.textContent = show ? '🙈' : '👁';
  }

  async function copyText(text) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      toast('คัดลอกแล้ว', 'success');
    } catch {
      toast('คัดลอกไม่สำเร็จ กรุณาคัดลอกเอง', 'warning');
    }
  }

  function showModal(html) {
    State.modalReturnFocus = document.activeElement;
    const root = $('#modal-root');
    root.innerHTML = `<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" tabindex="-1">${html}</section></div>`;
    const dialog = root.querySelector('[role="dialog"]');
    const title = dialog?.querySelector('header strong');
    if (title) {
      title.id = `modal-title-${Date.now()}`;
      dialog.setAttribute('aria-labelledby', title.id);
    } else {
      dialog?.setAttribute('aria-label', 'หน้าต่างดำเนินการ');
    }
    bindAccessibleMarkup(dialog);
    window.setTimeout(() => {
      const firstFocusable = dialog?.querySelector('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]');
      (firstFocusable || dialog)?.focus();
    }, 0);
  }

  function confirmAction({ title, message, confirmLabel = 'ยืนยัน', tone = 'danger' }) {
    return new Promise((resolve) => {
      State.confirmResolver = resolve;
      showModal(`<header><div><strong>${escapeHTML(title)}</strong><div class="muted small-text">โปรดตรวจสอบก่อนดำเนินการ</div></div><button class="btn small ghost" data-action="modal-close">ปิด</button></header><main><p class="confirm-message">${escapeHTML(message).replace(/\n/g, '<br>')}</p></main><footer><button class="btn ghost" data-action="confirm-resolve" data-value="false">ยกเลิก</button><button class="btn ${tone}" data-action="confirm-resolve" data-value="true">${escapeHTML(confirmLabel)}</button></footer>`);
    });
  }

  function closeModal() {
    $('#modal-root').innerHTML = '';
    if (State.modalReturnFocus?.isConnected) State.modalReturnFocus.focus();
    State.modalReturnFocus = null;
  }

  function bindAccessibleMarkup(root) {
    if (!root) return;

    $$('th:not([scope])', root).forEach((header) => {
      header.setAttribute('scope', 'col');
    });

    $$('label:not([for])', root).forEach((label) => {
      if (label.querySelector('input, select, textarea, button')) return;
      const field = label.closest('.field');
      const control = field?.querySelector('input:not([type="hidden"]), select, textarea');
      if (!control) return;

      if (!control.id) {
        accessibleControlSequence += 1;
        control.id = `demo-crm-field-${accessibleControlSequence}`;
      }
      label.htmlFor = control.id;
    });
  }

  function toast(message, type = '') {
    const root = $('#toast-root');
    const div = document.createElement('div');
    div.className = `toast ${type}`;
    div.setAttribute('role', type === 'error' ? 'alert' : 'status');
    div.textContent = message;
    root.appendChild(div);
    window.setTimeout(() => div.remove(), 4600);
  }

  function statusBadge(status, meta = null) {
    const statusMeta = meta || getStatusMetaByName(status);
    if (statusMeta) {
      return `<span class="badge status-dynamic" style="--status-color:${escapeAttr(normalizeStatusColor(statusMeta.color))}">${escapeHTML(statusMeta.name)}</span>`;
    }

    const className = status === STATUS.PENDING ? 'pending'
      : status === STATUS.ACTIVE ? 'active'
        : status === STATUS.EXPIRED ? 'expired'
          : status === STATUS.CLOSED ? 'closed'
            : status === STATUS.CUSTOMER ? 'customer'
              : '';
    return `<span class="badge ${className}">${escapeHTML(status)}</span>`;
  }

  function option(value, label, selected) {
    return `<option value="${escapeAttr(value)}" ${String(value) === String(selected) ? 'selected' : ''}>${escapeHTML(label)}</option>`;
  }


  function isManualLog(log) {
    if (!log) return false;
    if (log.source) return log.source === 'manual';

    const systemPrefixes = [
      'สร้างรายการเดโมใหม่',
      'สร้างรอบเดโมใหม่',
      'ส่งอีเมล',
      'บันทึกคิวอีเมล',
      'สร้างคิวอีเมล',
      'ลบรอบเดโม'
    ];
    return !systemPrefixes.some((prefix) => String(log.message || '').startsWith(prefix));
  }

  function canShowFirstEmailAction(row) {
    if (!row) return false;
    if (userIsAdmin()) return true;
    return !row.round?.first_email_sent_at;
  }

  function findProfile(id) {
    return State.profiles.find((profile) => profile.id === id) || null;
  }

  function findResponsiblePerson(id) {
    return State.responsiblePeople.find((person) => person.id === id) || null;
  }

  function getRoundResponsiblePersonId(round) {
    if (!round) return '';
    if (round.responsible_person_id) return round.responsible_person_id;

    const legacyProfile = findProfile(round.responsible_user_id);
    if (!legacyProfile?.email) return '';
    const matched = State.responsiblePeople.find((person) => normalize(person.email) === normalize(legacyProfile.email));
    return matched?.id || '';
  }

  function displayName(profile) {
    if (!profile) return '-';
    return profile.name || profile.full_name || profile.email || '-';
  }

  function initials(value) {
    const text = String(value || '').trim();
    if (!text) return 'U';
    const parts = text.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return text.slice(0, 2).toUpperCase();
  }

  function roleLabel(role) {
    if (role === 'admin') return 'ผู้ดูแล';
    if (role === 'user') return 'ผู้ใช้';
    return role || '-';
  }

  function userIsAdmin() {
    return State.profile?.role === 'admin';
  }

  function contactEmailsCopyText(row) {
    const emails = row?.company?.contact_emails || [];
    if (!emails.length) return '';
    return emails.join(', ');
  }

  function canCloseDemoRound(row) {
    if (!row?.round?.end_date) return false;
    return row.round.end_date <= todayISO() && !row.isFinalStatus;
  }

  function canHardDelete(row) {
    if (userIsAdmin()) return true;
    return row.round.created_by === State.profile?.id && (row.statusSystemKey === 'pending' || row.effectiveStatus === STATUS.PENDING);
  }

  function compareActivityLogLatest(a, b) {
    const dateDiff = new Date(b?.created_at || 0) - new Date(a?.created_at || 0);
    if (dateDiff !== 0) return dateDiff;
    return String(b?.id || '').localeCompare(String(a?.id || ''));
  }

  function canModifyLog(log, latestId = null) {
    const companyLogs = State.activityLogs
      .filter((item) => item.company_id === log.company_id && isManualLog(item))
      .sort(compareActivityLogLatest);
    const actualLatestId = latestId || companyLogs[0]?.id;
    if (!actualLatestId || log.id !== actualLatestId) return false;
    return userIsAdmin() || log.created_by === State.profile?.id;
  }

  function computeStatus(round) {
    if (!round) return STATUS.PENDING;
    if (FINAL_STATUSES.has(round.status)) return round.status;

    const today = todayISO();
    if (round.start_date && today < round.start_date) return STATUS.PENDING;
    if (round.end_date && today > round.end_date) return STATUS.EXPIRED;
    return STATUS.ACTIVE;
  }

  function formatRemaining(days) {
    return window.DemoCrmUtils.formatRemaining(days);
  }

  function daysBetween(start, end) {
    return window.DemoCrmUtils.daysBetween(start, end);
  }

  function currentMonthKey() {
    return window.DemoCrmUtils.currentMonthKey();
  }

  function shiftMonthKey(monthKey, delta) {
    return window.DemoCrmUtils.shiftMonthKey(monthKey, delta);
  }

  function formatCalendarMonth(monthKey) {
    return window.DemoCrmUtils.formatCalendarMonth(monthKey);
  }

  function todayISO() {
    return window.DemoCrmUtils.todayISO();
  }

  function addDaysISO(date, days) {
    return window.DemoCrmUtils.addDaysISO(date, days);
  }

  function defaultMonthRange() {
    return {
      start: '',
      end: ''
    };
  }

  function dateInRange(date, start, end) {
    return window.DemoCrmUtils.dateInRange(date, start, end);
  }

  function formatDate(value) {
    return window.DemoCrmUtils.formatDate(value);
  }

  function formatDateTime(value) {
    return window.DemoCrmUtils.formatDateTime(value);
  }

  function parseDateValue(value, includeTime) {
    return window.DemoCrmUtils.parseDateValue(value, includeTime);
  }

  function formatDateParts(date, includeTime) {
    return window.DemoCrmUtils.formatDateParts(date, includeTime);
  }

  function normalize(value) {
    return window.DemoCrmUtils.normalize(value);
  }

  function isEmail(value) {
    return window.DemoCrmUtils.isEmail(value);
  }

  function unique(values) {
    return window.DemoCrmUtils.unique(values);
  }


  function escapeCSSIdent(value) {
    return window.DemoCrmUtils.escapeCSSIdent(value);
  }

  function escapeHTML(value) {
    return window.DemoCrmUtils.escapeHTML(value);
  }

  function escapeAttr(value) {
    return window.DemoCrmUtils.escapeAttr(value);
  }

  function withTimeout(promise, timeoutMs, message) {
    let timerId;
    const timeout = new Promise((_resolve, reject) => {
      timerId = window.setTimeout(() => reject(new Error(message || 'request timeout')), timeoutMs);
    });

    return Promise.race([
      Promise.resolve(promise),
      timeout
    ]).finally(() => window.clearTimeout(timerId));
  }

  function activityLogMutationError(error) {
    const message = safeError(error);
    if (/Only latest manual activity log/i.test(message)) {
      return new Error('แก้ไข/ลบได้เฉพาะบันทึกล่าสุดของบริษัท และต้องเป็นเจ้าของบันทึกหรือผู้ดูแลระบบเท่านั้น');
    }
    if (/Activity log message cannot be empty/i.test(message)) {
      return new Error('ข้อความบันทึกห้ามว่าง');
    }
    if (/Activity log not found/i.test(message)) {
      return new Error('ไม่พบบันทึกที่ต้องการแก้ไข/ลบ');
    }
    if (
      /row-level security/i.test(message)
      || /can_update_latest_activity_log/i.test(message)
      || /activity_log_can_mutate/i.test(message)
      || /soft_delete_latest_activity_log/i.test(message)
      || /update_latest_activity_log_message/i.test(message)
      || /could not find.*function/i.test(message)
      || /schema cache/i.test(message)
    ) {
      return new Error('แก้ไข/ลบบันทึกไม่สำเร็จ: กรุณารัน SQL v1.4.4 เพื่ออัปเดต RPC/RLS ของ activity_logs แล้วลองใหม่');
    }
    return error;
  }

  function hardDeleteDemoError(error) {
    const message = safeError(error);

    if (/Only an admin or the owner of a pending demo round/i.test(message)) {
      return new Error('ไม่มีสิทธิ์ลบรายการนี้ ต้องเป็นผู้ดูแลระบบ หรือเป็นเจ้าของรายการที่อยู่ในสถานะรอดำเนินการ');
    }

    if (/Demo round not found/i.test(message)) {
      return new Error('ไม่พบรายการเดโม อาจถูกลบไปแล้ว กรุณารีเฟรชข้อมูล');
    }

    if (
      /hard_delete_demo_round/i.test(message)
      || /could not find.*function/i.test(message)
      || /schema cache/i.test(message)
    ) {
      return new Error('ฟังก์ชันฐานข้อมูลยังไม่พร้อม กรุณารัน migrations ล่าสุดแล้วลองใหม่');
    }

    if (/foreign key|violates.*constraint/i.test(message)) {
      return new Error('ลบรายการไม่สำเร็จ เนื่องจากยังมีข้อมูลอื่นอ้างอิงรายการนี้ กรุณาตรวจสอบฐานข้อมูล');
    }

    return error instanceof Error ? error : new Error(message);
  }

  function migrationAwareError(error, functionName = '') {
    const message = safeError(error);
    if (
      /could not find.*function/i.test(message)
      || /schema cache/i.test(message)
      || (functionName && message.includes(functionName))
    ) {
      return new Error('ฟังก์ชันฐานข้อมูลยังไม่พร้อม กรุณารัน migrations ล่าสุดแล้วรีเฟรชหน้าเว็บ');
    }
    return error instanceof Error ? error : new Error(message);
  }

  function demoSaveError(error) {
    const message = safeError(error);
    const mappings = [
      [/COMPANY_NAME_EXISTS/i, 'มีบริษัทชื่อนี้อยู่แล้ว กรุณาเปิดรายการเดิมและใช้คำสั่งต่ออายุแทนการสร้างซ้ำ'],
      [/COMPANY_CONFLICT/i, 'ข้อมูลบริษัทนี้ถูกแก้ไขจากผู้ใช้อื่นแล้ว กรุณารีเฟรชและตรวจข้อมูลล่าสุดก่อนบันทึกอีกครั้ง'],
      [/DEMO_ROUND_CONFLICT/i, 'รายการนี้ถูกแก้ไขจากผู้ใช้อื่นแล้ว กรุณารีเฟรชและตรวจข้อมูลล่าสุดก่อนบันทึกอีกครั้ง'],
      [/DEMO_ROUND_NOT_FOUND_OR_FORBIDDEN|DEMO_ROUND_UPDATE_FORBIDDEN|RENEW_SOURCE_UPDATE_FORBIDDEN/i, 'ไม่พบรายการหรือไม่มีสิทธิ์แก้ไข กรุณารีเฟรชข้อมูล'],
      [/INVALID_DEMO_DATE_RANGE/i, 'วันที่สิ้นสุดต้องไม่ก่อนวันที่เริ่ม'],
      [/INVALID_STATUS/i, 'สถานะที่เลือกไม่สามารถใช้กับรายการนี้ กรุณารีเฟรชหน้าเว็บแล้วลองใหม่'],
      [/CLOSED_STATUS_NOT_CONFIGURED/i, 'ยังไม่ได้ตั้งค่าสถานะปิดรายการใน Status Master'],
      [/ACTIVE_PROFILE_REQUIRED/i, 'โปรไฟล์ผู้ใช้งานถูกปิดหรือไม่พร้อมใช้งาน']
    ];
    const matched = mappings.find(([pattern]) => pattern.test(message));
    if (matched) return new Error(matched[1]);
    return migrationAwareError(error, 'save_demo_round_transaction');
  }

  function safeError(error) {
    return window.DemoCrmUtils.safeError(error);
  }
})();
