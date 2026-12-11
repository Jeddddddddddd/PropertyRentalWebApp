        /**
         * RENTAL PROPERTY MANAGEMENT AND PAYMENT MONITORING SYSTEM
         * Core Modules:
         * 1. Dashboard Overview
         * 2. Tenant Registration & Directory
         * 3. Rental Payment Tracking
         * 4. Maintenance Requests
         * 5. Monthly Income Reports
         */

        const STORAGE_KEY = 'proptrack_rental_system_v1';
        const CURRENT_MONTH = '2026-12'; // December 2026

        // Default Pre-populated Realistic Sample Data
        const DEFAULT_STATE = {
            tenants: [
                {
                    id: 't1',
                    name: 'Maria Clara Santos',
                    unit: 'Unit 101 - Ground Flr',
                    phone: '+63 917 555 0142',
                    email: 'maria.santos@email.com',
                    monthlyRent: 12500,
                    deposit: 25000,
                    leaseStart: '2026-06-01',
                    status: 'Active'
                },
                {
                    id: 't2',
                    name: 'Juan Carlos Reyes',
                    unit: 'Unit 102 - Ground Flr',
                    phone: '+63 918 442 8891',
                    email: 'jcreyes@email.com',
                    monthlyRent: 12500,
                    deposit: 25000,
                    leaseStart: '2026-07-15',
                    status: 'Active'
                },
                {
                    id: 't3',
                    name: 'Angela Mae Mendoza',
                    unit: 'Unit 201 - 2nd Flr',
                    phone: '+63 927 891 3304',
                    email: 'angela.mendoza@email.com',
                    monthlyRent: 15000,
                    deposit: 30000,
                    leaseStart: '2026-08-01',
                    status: 'Active'
                },
                {
                    id: 't4',
                    name: 'Roberto D. Villanueva',
                    unit: 'Unit 202 - 2nd Flr',
                    phone: '+63 905 712 9940',
                    email: 'rvillanueva@email.com',
                    monthlyRent: 15000,
                    deposit: 30000,
                    leaseStart: '2026-09-01',
                    status: 'Active'
                },
                {
                    id: 't5',
                    name: 'Sophia Grace Lim',
                    unit: 'Unit 301 - Penthouse',
                    phone: '+63 919 304 7712',
                    email: 'sophia.lim@email.com',
                    monthlyRent: 18000,
                    deposit: 36000,
                    leaseStart: '2026-12-01',
                    status: 'Pending'
                }
            ],
            payments: [
                // Current Month: December 2026 (2026-12)
                {
                    id: 'p101',
                    tenantId: 't1',
                    month: '2026-12',
                    amountDue: 12500,
                    amountPaid: 12500,
                    status: 'Paid',
                    method: 'GCash',
                    paymentDate: '2026-12-02',
                    reference: 'GC-98234102'
                },
                {
                    id: 'p102',
                    tenantId: 't2',
                    month: '2026-12',
                    amountDue: 12500,
                    amountPaid: 6500,
                    status: 'Partial',
                    method: 'Bank Transfer',
                    paymentDate: '2026-12-05',
                    reference: 'BPI-441092'
                },
                {
                    id: 'p103',
                    tenantId: 't3',
                    month: '2026-12',
                    amountDue: 15000,
                    amountPaid: 15000,
                    status: 'Paid',
                    method: 'Bank Transfer',
                    paymentDate: '2026-12-01',
                    reference: 'BDO-773120'
                },
                {
                    id: 'p104',
                    tenantId: 't4',
                    month: '2026-12',
                    amountDue: 15000,
                    amountPaid: 0,
                    status: 'Overdue',
                    method: '-',
                    paymentDate: '',
                    reference: ''
                },
                {
                    id: 'p105',
                    tenantId: 't5',
                    month: '2026-12',
                    amountDue: 18000,
                    amountPaid: 0,
                    status: 'Unpaid',
                    method: '-',
                    paymentDate: '',
                    reference: ''
                },
                // Past Month: November 2026 (2026-11)
                {
                    id: 'p091',
                    tenantId: 't1',
                    month: '2026-11',
                    amountDue: 12500,
                    amountPaid: 12500,
                    status: 'Paid',
                    method: 'GCash',
                    paymentDate: '2026-11-03',
                    reference: 'GC-88120311'
                },
                {
                    id: 'p092',
                    tenantId: 't2',
                    month: '2026-11',
                    amountDue: 12500,
                    amountPaid: 12500,
                    status: 'Paid',
                    method: 'Cash',
                    paymentDate: '2026-11-04',
                    reference: 'OR-1042'
                },
                {
                    id: 'p093',
                    tenantId: 't3',
                    month: '2026-11',
                    amountDue: 15000,
                    amountPaid: 15000,
                    status: 'Paid',
                    method: 'Bank Transfer',
                    paymentDate: '2026-11-02',
                    reference: 'BDO-662910'
                },
                {
                    id: 'p094',
                    tenantId: 't4',
                    month: '2026-11',
                    amountDue: 15000,
                    amountPaid: 12000,
                    status: 'Partial',
                    method: 'Cash',
                    paymentDate: '2026-11-10',
                    reference: 'OR-1049'
                },
                // Past Month: October 2026 (2026-10)
                {
                    id: 'p081',
                    tenantId: 't1',
                    month: '2026-10',
                    amountDue: 12500,
                    amountPaid: 12500,
                    status: 'Paid',
                    method: 'GCash',
                    paymentDate: '2026-10-02',
                    reference: 'GC-77129044'
                },
                {
                    id: 'p082',
                    tenantId: 't2',
                    month: '2026-10',
                    amountDue: 12500,
                    amountPaid: 12500,
                    status: 'Paid',
                    method: 'Cash',
                    paymentDate: '2026-10-05',
                    reference: 'OR-1019'
                },
                {
                    id: 'p083',
                    tenantId: 't3',
                    month: '2026-10',
                    amountDue: 15000,
                    amountPaid: 15000,
                    status: 'Paid',
                    method: 'Bank Transfer',
                    paymentDate: '2026-10-01',
                    reference: 'BDO-551902'
                },
                {
                    id: 'p084',
                    tenantId: 't4',
                    month: '2026-10',
                    amountDue: 15000,
                    amountPaid: 15000,
                    status: 'Paid',
                    method: 'GCash',
                    paymentDate: '2026-10-04',
                    reference: 'GC-77451200'
                }
            ],
            maintenance: [
                {
                    id: 'm1',
                    tenantId: 't2',
                    title: 'Kitchen Sink Pipe Leak',
                    category: 'Plumbing',
                    description: 'Water dripping steadily from the U-bend pipe under the kitchen sink whenever the faucet runs.',
                    priority: 'High',
                    status: 'Open',
                    createdAt: '2026-12-09'
                },
                {
                    id: 'm2',
                    tenantId: 't3',
                    title: 'Split-Type Aircon Not Cooling',
                    category: 'Appliance',
                    description: 'Bedroom AC unit blows warm air and blinks timer light after 15 minutes.',
                    priority: 'Medium',
                    status: 'In Progress',
                    createdAt: '2026-12-07'
                },
                {
                    id: 'm3',
                    tenantId: 't4',
                    title: 'Bathroom Exhaust Fan Noise',
                    category: 'Electrical',
                    description: 'Exhaust fan makes a loud rattling sound when switched on.',
                    priority: 'Low',
                    status: 'Open',
                    createdAt: '2026-12-08'
                },
                {
                    id: 'm4',
                    tenantId: 't1',
                    title: 'Main Door Deadbolt Alignment',
                    category: 'General',
                    description: 'Deadbolt latch needs slight filing to lock smoothly without pushing the door.',
                    priority: 'Low',
                    status: 'Resolved',
                    createdAt: '2026-11-28'
                }
            ],
            activities: [
                { id: 'a1', text: 'New repair ticket: Kitchen Sink Pipe Leak (Unit 102)', time: 'Yesterday', type: 'maintenance' },
                { id: 'a2', text: 'Partial payment ₱6,500 received from Juan Carlos Reyes', time: 'Dec 5', type: 'payment' },
                { id: 'a3', text: 'Full rent ₱12,500 paid by Maria Clara Santos via GCash', time: 'Dec 2', type: 'payment' },
                { id: 'a4', text: 'Sophia Grace Lim registered for Unit 301', time: 'Dec 1', type: 'tenant' }
            ]
        };

        // Application Runtime State
        let state = loadState();
        let activeTab = 'dashboard';
        let tenantSearch = '';
        let tenantFilter = 'All';
        let paymentFilter = 'All';
        let paymentMonthFilter = CURRENT_MONTH;
        let maintStatusFilter = 'All';
        let reportSelectedMonth = CURRENT_MONTH;

        // --- Persistence Helpers ---
        function loadState() {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (raw) {
                    return JSON.parse(raw);
                }
            } catch (e) {
                console.error('Failed to read localStorage:', e);
            }
            return JSON.parse(JSON.stringify(DEFAULT_STATE));
        }

        function saveState() {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            } catch (e) {
                console.error('Failed to save localStorage:', e);
            }
            updateBadges();
        }

        function resetDemoData() {
            showConfirmModal(
                'Reset Demo Data?',
                'This will restore the initial sample tenants, payments, and maintenance tickets.',
                () => {
                    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
                    saveState();
                    renderCurrentView();
                    showToast('Demo data restored to defaults', 'info');
                }
            );
        }

        function logActivity(text, type = 'info') {
            state.activities.unshift({
                id: 'act_' + Date.now(),
                text,
                time: 'Just now',
                type
            });
            if (state.activities.length > 15) state.activities.pop();
        }

        // --- Formatting Utilities ---
        function formatCurrency(amount) {
            return '₱' + Number(amount || 0).toLocaleString('en-PH', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
        }

        function formatMonthLabel(ym) {
            if (!ym) return '';
            const [y, m] = ym.split('-');
            const date = new Date(Number(y), Number(m) - 1, 1);
            return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        }

        function formatShortMonth(ym) {
            const [y, m] = ym.split('-');
            const date = new Date(Number(y), Number(m) - 1, 1);
            return date.toLocaleDateString('en-US', { month: 'short' });
        }

        function getTenantById(id) {
            return state.tenants.find(t => t.id === id) || { name: 'Unknown Tenant', unit: 'N/A', monthlyRent: 0 };
        }

        function getAvailableMonths() {
            const set = new Set([CURRENT_MONTH, '2026-11', '2026-10']);
            state.payments.forEach(p => set.add(p.month));
            return Array.from(set).sort().reverse();
        }

        // --- Navigation & View Switching ---
        function switchTab(tab) {
            activeTab = tab;

            // Update bottom nav visual state
            document.querySelectorAll('.nav-btn').forEach(btn => {
                const isTarget = btn.dataset.tab === tab;
                const iconWrap = btn.querySelector('.nav-icon-wrap');
                const label = btn.querySelector('span');
                if (isTarget) {
                    btn.classList.remove('text-slate-400', 'hover:text-slate-600');
                    btn.classList.add('text-indigo-600');
                    iconWrap.classList.add('bg-indigo-50');
                    label.classList.remove('font-medium');
                    label.classList.add('font-semibold');
                } else {
                    btn.classList.add('text-slate-400', 'hover:text-slate-600');
                    btn.classList.remove('text-indigo-600');
                    iconWrap.classList.remove('bg-indigo-50');
                    label.classList.add('font-medium');
                    label.classList.remove('font-semibold');
                }
            });

            // Update Header Title
            const headers = {
                dashboard: ['PropTrack', 'Rental & Payment Monitor'],
                tenants: ['Tenant Directory', `${state.tenants.length} Registered Units`],
                payments: ['Payment Tracking', 'Rent Ledger & Receipts'],
                maintenance: ['Maintenance', 'Repair Tickets & Status'],
                reports: ['Income Reports', 'Monthly Financial Analytics']
            };
            document.getElementById('header-title').textContent = headers[tab][0];
            document.getElementById('header-subtitle').textContent = headers[tab][1];

            renderCurrentView();
        }

        function updateBadges() {
            const openCount = state.maintenance.filter(m => m.status !== 'Resolved').length;
            const badge = document.getElementById('nav-maint-badge');
            if (openCount > 0) {
                badge.classList.remove('hidden');
            } else {
                badge.classList.add('hidden');
            }
        }

        function renderCurrentView() {
            const main = document.getElementById('main-content');
            main.scrollTop = 0;

            if (activeTab === 'dashboard') renderDashboard(main);
            else if (activeTab === 'tenants') renderTenants(main);
            else if (activeTab === 'payments') renderPayments(main);
            else if (activeTab === 'maintenance') renderMaintenance(main);
            else if (activeTab === 'reports') renderReports(main);

            lucide.createIcons();
            updateBadges();
        }

        // ==========================================
        // 1. DASHBOARD / OVERVIEW MODULE
        // ==========================================
        function renderDashboard(container) {
            const activeTenants = state.tenants.filter(t => t.status === 'Active').length;
            const totalTenants = state.tenants.length;

            const currentPayments = state.payments.filter(p => p.month === CURRENT_MONTH);
            const expectedRent = currentPayments.reduce((sum, p) => sum + Number(p.amountDue), 0);
            const collectedRent = currentPayments.reduce((sum, p) => sum + Number(p.amountPaid), 0);
            const pendingCount = currentPayments.filter(p => p.status !== 'Paid').length;
            const collectionPct = expectedRent > 0 ? Math.round((collectedRent / expectedRent) * 100) : 0;

            const openRepairs = state.maintenance.filter(m => m.status !== 'Resolved').length;
            const urgentRepairs = state.maintenance.filter(m => m.status !== 'Resolved' && m.priority === 'High').length;

            container.innerHTML = `
                <div class="animate-view space-y-4">
                    <!-- Hero Collection Summary Card -->
                    <div class="bg-gradient-to-br from-indigo-600 via-indigo-700 to-blue-800 rounded-3xl p-5 text-white shadow-lg shadow-indigo-200/70">
                        <div class="flex items-center justify-between mb-3">
                            <span class="text-xs font-medium bg-white/15 px-2.5 py-1 rounded-full backdrop-blur-sm">
                                ${formatMonthLabel(CURRENT_MONTH)}
                            </span>
                            <span class="text-xs font-semibold text-indigo-100">${collectionPct}% Collected</span>
                        </div>
                        <p class="text-xs text-indigo-100 font-medium">Collected Rent This Month</p>
                        <div class="flex items-baseline gap-2 mt-0.5">
                            <h2 class="text-2xl font-extrabold tracking-tight">${formatCurrency(collectedRent)}</h2>
                            <span class="text-xs text-indigo-200">/ ${formatCurrency(expectedRent)}</span>
                        </div>
                        <!-- Progress Bar -->
                        <div class="w-full h-2 bg-white/20 rounded-full mt-3.5 overflow-hidden">
                            <div class="h-full bg-emerald-400 rounded-full transition-all duration-500" style="width: ${collectionPct}%"></div>
                        </div>
                        <div class="flex items-center justify-between mt-3 pt-3 border-t border-white/15 text-[11px] text-indigo-100">
                            <span>Outstanding: <strong class="text-white">${formatCurrency(Math.max(0, expectedRent - collectedRent))}</strong></span>
                            <button onclick="switchTab('reports')" class="flex items-center gap-1 font-semibold text-white hover:underline">
                                View Report <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
                            </button>
                        </div>
                    </div>

                    <!-- 4 KPI Grid Cards -->
                    <div class="grid grid-cols-2 gap-3">
                        <div onclick="switchTab('tenants')" class="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm cursor-pointer hover:border-indigo-200 transition active:scale-[0.98]">
                            <div class="flex items-center justify-between mb-2">
                                <div class="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                    <i data-lucide="users" class="w-4 h-4"></i>
                                </div>
                                <span class="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">${activeTenants} Active</span>
                            </div>
                            <div class="text-xl font-bold text-slate-900">${totalTenants}</div>
                            <div class="text-xs text-slate-500 font-medium">Registered Tenants</div>
                        </div>

                        <div onclick="switchTab('payments')" class="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm cursor-pointer hover:border-indigo-200 transition active:scale-[0.98]">
                            <div class="flex items-center justify-between mb-2">
                                <div class="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                                    <i data-lucide="clock-alert" class="w-4 h-4"></i>
                                </div>
                                <span class="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">Action</span>
                            </div>
                            <div class="text-xl font-bold text-slate-900">${pendingCount}</div>
                            <div class="text-xs text-slate-500 font-medium">Pending Payments</div>
                        </div>

                        <div onclick="switchTab('maintenance')" class="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm cursor-pointer hover:border-indigo-200 transition active:scale-[0.98]">
                            <div class="flex items-center justify-between mb-2">
                                <div class="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                                    <i data-lucide="wrench" class="w-4 h-4"></i>
                                </div>
                                ${urgentRepairs > 0 ? `<span class="text-[11px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">${urgentRepairs} Urgent</span>` : ''}
                            </div>
                            <div class="text-xl font-bold text-slate-900">${openRepairs}</div>
                            <div class="text-xs text-slate-500 font-medium">Open Repairs</div>
                        </div>

                        <div onclick="switchTab('reports')" class="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm cursor-pointer hover:border-indigo-200 transition active:scale-[0.98]">
                            <div class="flex items-center justify-between mb-2">
                                <div class="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                    <i data-lucide="trending-up" class="w-4 h-4"></i>
                                </div>
                                <span class="text-[11px] font-semibold text-slate-500">Dec '26</span>
                            </div>
                            <div class="text-xl font-bold text-slate-900">${formatCurrency(expectedRent)}</div>
                            <div class="text-xs text-slate-500 font-medium">Expected Monthly</div>
                        </div>
                    </div>

                    <!-- Quick Actions Row -->
                    <div>
                        <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 px-0.5">Quick Actions</h3>
                        <div class="grid grid-cols-3 gap-2.5">
                            <button onclick="openTenantModal()" class="bg-white hover:bg-indigo-50/60 border border-slate-100 p-3 rounded-2xl shadow-sm flex flex-col items-center text-center gap-1.5 transition active:scale-95">
                                <div class="w-9 h-9 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
                                    <i data-lucide="user-plus" class="w-4 h-4"></i>
                                </div>
                                <span class="text-[11px] font-semibold text-slate-700 leading-tight">Add Tenant</span>
                            </button>
                            <button onclick="openPaymentModal()" class="bg-white hover:bg-emerald-50/60 border border-slate-100 p-3 rounded-2xl shadow-sm flex flex-col items-center text-center gap-1.5 transition active:scale-95">
                                <div class="w-9 h-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                                    <i data-lucide="banknote" class="w-4 h-4"></i>
                                </div>
                                <span class="text-[11px] font-semibold text-slate-700 leading-tight">Log Payment</span>
                            </button>
                            <button onclick="openMaintenanceModal()" class="bg-white hover:bg-rose-50/60 border border-slate-100 p-3 rounded-2xl shadow-sm flex flex-col items-center text-center gap-1.5 transition active:scale-95">
                                <div class="w-9 h-9 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                                    <i data-lucide="hammer" class="w-4 h-4"></i>
                                </div>
                                <span class="text-[11px] font-semibold text-slate-700 leading-tight">New Repair</span>
                            </button>
                        </div>
                    </div>

                    <!-- Pending Rent Alerts Preview -->
                    ${pendingCount > 0 ? `
                    <div class="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm">
                        <div class="flex items-center justify-between mb-3">
                            <h3 class="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                                <span class="w-2 h-2 rounded-full bg-amber-500"></span>
                                Pending Rent (${formatShortMonth(CURRENT_MONTH)})
                            </h3>
                            <button onclick="switchTab('payments')" class="text-[11px] font-semibold text-indigo-600">See All</button>
                        </div>
                        <div class="space-y-2.5">
                            ${currentPayments.filter(p => p.status !== 'Paid').slice(0, 2).map(p => {
                                const t = getTenantById(p.tenantId);
                                const bal = p.amountDue - p.amountPaid;
                                return `
                                <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                                    <div class="min-w-0 pr-2">
                                        <p class="text-xs font-bold text-slate-800 truncate">${t.name}</p>
                                        <p class="text-[11px] text-slate-500">${t.unit} • Bal: <span class="font-semibold text-rose-600">${formatCurrency(bal)}</span></p>
                                    </div>
                                    <button onclick="quickMarkPaid('${p.id}')" class="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold px-2.5 py-1.5 rounded-lg transition active:scale-95">
                                        Mark Paid
                                    </button>
                                </div>`;
                            }).join('')}
                        </div>
                    </div>` : ''}

                    <!-- Recent Activity Feed -->
                    <div class="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm">
                        <h3 class="text-xs font-bold text-slate-800 mb-3">Recent Activity</h3>
                        <div class="space-y-3">
                            ${state.activities.slice(0, 4).map(act => {
                                const iconMap = {
                                    payment: { icon: 'check-circle-2', color: 'text-emerald-600 bg-emerald-50' },
                                    maintenance: { icon: 'wrench', color: 'text-rose-600 bg-rose-50' },
                                    tenant: { icon: 'user-check', color: 'text-indigo-600 bg-indigo-50' },
                                    info: { icon: 'bell', color: 'text-slate-600 bg-slate-100' }
                                };
                                const meta = iconMap[act.type] || iconMap.info;
                                return `
                                <div class="flex items-start gap-2.5">
                                    <div class="w-7 h-7 rounded-lg ${meta.color} flex items-center justify-center shrink-0 mt-0.5">
                                        <i data-lucide="${meta.icon}" class="w-3.5 h-3.5"></i>
                                    </div>
                                    <div class="flex-1 min-w-0">
                                        <p class="text-xs text-slate-700 leading-snug">${act.text}</p>
                                        <span class="text-[10px] text-slate-400 font-medium">${act.time}</span>
                                    </div>
                                </div>`;
                            }).join('')}
                        </div>
                    </div>
                </div>
            `;
        }

        // ==========================================
        // 2. TENANT REGISTRATION & DIRECTORY MODULE
        // ==========================================
        function renderTenants(container) {
            const filtered = state.tenants.filter(t => {
                const matchesStatus = tenantFilter === 'All' || t.status === tenantFilter;
                const q = tenantSearch.toLowerCase();
                const matchesQuery = !q || t.name.toLowerCase().includes(q) || t.unit.toLowerCase().includes(q) || t.phone.toLowerCase().includes(q);
                return matchesStatus && matchesQuery;
            });

            container.innerHTML = `
                <div class="animate-view space-y-3.5">
                    <!-- Search + Register Action -->
                    <div class="flex gap-2">
                        <div class="relative flex-1">
                            <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
                            <input type="text" value="${tenantSearch}" oninput="handleTenantSearch(this.value)" placeholder="Search tenant or unit..." class="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        </div>
                        <button onclick="openTenantModal()" class="bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition active:scale-95 shrink-0">
                            <i data-lucide="user-plus" class="w-4 h-4"></i>
                            <span>Register</span>
                        </button>
                    </div>

                    <!-- Filter Chips -->
                    <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                        ${['All', 'Active', 'Pending'].map(st => `
                            <button onclick="setTenantFilter('${st}')" class="px-3 py-1.5 rounded-full text-xs font-semibold transition ${tenantFilter === st ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'}">
                                ${st} (${st === 'All' ? state.tenants.length : state.tenants.filter(t => t.status === st).length})
                            </button>
                        `).join('')}
                    </div>

                    <!-- Tenant Cards List -->
                    <div class="space-y-3">
                        ${filtered.length === 0 ? `
                            <div class="bg-white rounded-2xl p-8 text-center border border-slate-100">
                                <div class="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-2">
                                    <i data-lucide="users" class="w-6 h-6"></i>
                                </div>
                                <p class="text-sm font-semibold text-slate-700">No tenants found</p>
                                <p class="text-xs text-slate-400 mt-1">Try adjusting your search or register a new tenant.</p>
                            </div>
                        ` : filtered.map(t => `
                            <div onclick="openTenantDetailModal('${t.id}')" class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm hover:border-indigo-200 transition cursor-pointer active:scale-[0.99]">
                                <div class="flex items-start justify-between gap-2">
                                    <div class="flex items-center gap-3">
                                        <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                                            ${t.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                                        </div>
                                        <div>
                                            <h4 class="text-sm font-bold text-slate-900">${t.name}</h4>
                                            <p class="text-xs font-medium text-indigo-600">${t.unit}</p>
                                        </div>
                                    </div>
                                    <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${t.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">
                                        ${t.status}
                                    </span>
                                </div>
                                <div class="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
                                    <div>
                                        <span class="text-slate-400 block text-[10px] uppercase font-semibold">Monthly Rent</span>
                                        <span class="font-bold text-slate-800">${formatCurrency(t.monthlyRent)}</span>
                                    </div>
                                    <div>
                                        <span class="text-slate-400 block text-[10px] uppercase font-semibold">Lease Start</span>
                                        <span class="font-medium text-slate-700">${t.leaseStart}</span>
                                    </div>
                                </div>
                                <div class="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
                                    <span class="flex items-center gap-1"><i data-lucide="phone" class="w-3 h-3"></i> ${t.phone}</span>
                                    <span class="text-indigo-600 font-semibold flex items-center gap-0.5">Details <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        function handleTenantSearch(val) {
            tenantSearch = val;
            renderTenants(document.getElementById('main-content'));
            lucide.createIcons();
        }

        function setTenantFilter(status) {
            tenantFilter = status;
            renderCurrentView();
        }

        function openTenantModal(editId = null) {
            const tenant = editId ? state.tenants.find(t => t.id === editId) : null;
            openModal(tenant ? 'Edit Tenant Record' : 'Register New Tenant', `
                <form onsubmit="saveTenantForm(event, '${editId || ''}')" class="space-y-3.5">
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                        <input type="text" name="name" required value="${tenant ? tenant.name : ''}" placeholder="e.g., Juan Dela Cruz" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                    </div>
                    <div class="grid grid-cols-2 gap-2.5">
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Unit / Room # *</label>
                            <input type="text" name="unit" required value="${tenant ? tenant.unit : ''}" placeholder="e.g., Unit 302" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Lease Status</label>
                            <select name="status" class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                                <option value="Active" ${tenant && tenant.status === 'Active' ? 'selected' : ''}>Active</option>
                                <option value="Pending" ${tenant && tenant.status === 'Pending' ? 'selected' : ''}>Pending</option>
                            </select>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-2.5">
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                            <input type="tel" name="phone" required value="${tenant ? tenant.phone : ''}" placeholder="+63 917 000 0000" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                            <input type="email" name="email" value="${tenant ? tenant.email : ''}" placeholder="tenant@email.com" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-2.5">
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Monthly Rent (₱) *</label>
                            <input type="number" name="monthlyRent" required min="500" step="100" value="${tenant ? tenant.monthlyRent : '12000'}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Security Deposit (₱)</label>
                            <input type="number" name="deposit" min="0" step="100" value="${tenant ? tenant.deposit : '24000'}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Lease Start Date *</label>
                        <input type="date" name="leaseStart" required value="${tenant ? tenant.leaseStart : '2026-12-10'}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                    </div>
                    <div class="pt-2 flex gap-2">
                        <button type="button" onclick="closeModal()" class="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
                        <button type="submit" class="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 shadow-sm">
                            ${tenant ? 'Update Tenant' : 'Save Tenant'}
                        </button>
                    </div>
                </form>
            `);
        }

        function saveTenantForm(e, editId) {
            e.preventDefault();
            const fd = new FormData(e.target);
            const payload = {
                name: fd.get('name').trim(),
                unit: fd.get('unit').trim(),
                status: fd.get('status'),
                phone: fd.get('phone').trim(),
                email: fd.get('email').trim() || 'N/A',
                monthlyRent: Number(fd.get('monthlyRent')),
                deposit: Number(fd.get('deposit') || 0),
                leaseStart: fd.get('leaseStart')
            };

            if (editId) {
                const idx = state.tenants.findIndex(t => t.id === editId);
                if (idx !== -1) {
                    state.tenants[idx] = { ...state.tenants[idx], ...payload };
                    logActivity(`Updated tenant info for ${payload.name}`, 'tenant');
                    showToast('Tenant record updated!', 'success');
                }
            } else {
                const newId = 't_' + Date.now();
                state.tenants.unshift({ id: newId, ...payload });
                // Automatically generate current month billing entry
                state.payments.unshift({
                    id: 'p_' + Date.now(),
                    tenantId: newId,
                    month: CURRENT_MONTH,
                    amountDue: payload.monthlyRent,
                    amountPaid: 0,
                    status: 'Unpaid',
                    method: '-',
                    paymentDate: '',
                    reference: ''
                });
                logActivity(`Registered new tenant: ${payload.name} (${payload.unit})`, 'tenant');
                showToast('New tenant registered & billed!', 'success');
            }

            saveState();
            closeModal();
            renderCurrentView();
        }

        function openTenantDetailModal(id) {
            const t = state.tenants.find(item => item.id === id);
            if (!t) return;
            const tenantPayments = state.payments.filter(p => p.tenantId === id);

            openModal('Tenant Profile', `
                <div class="space-y-4">
                    <div class="flex items-center gap-3.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                        <div class="w-12 h-12 rounded-2xl bg-indigo-600 text-white font-bold text-base flex items-center justify-center">
                            ${t.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                        </div>
                        <div class="flex-1">
                            <h3 class="text-base font-bold text-slate-900">${t.name}</h3>
                            <p class="text-xs font-semibold text-indigo-600">${t.unit}</p>
                        </div>
                        <span class="text-xs font-semibold px-2.5 py-1 rounded-full ${t.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}">
                            ${t.status}
                        </span>
                    </div>

                    <div class="grid grid-cols-2 gap-3 text-xs">
                        <div class="p-3 rounded-xl border border-slate-100 bg-white">
                            <span class="text-slate-400 block text-[10px] uppercase font-bold">Monthly Rate</span>
                            <span class="text-sm font-bold text-slate-900 mt-0.5 block">${formatCurrency(t.monthlyRent)}</span>
                        </div>
                        <div class="p-3 rounded-xl border border-slate-100 bg-white">
                            <span class="text-slate-400 block text-[10px] uppercase font-bold">Security Deposit</span>
                            <span class="text-sm font-bold text-slate-900 mt-0.5 block">${formatCurrency(t.deposit)}</span>
                        </div>
                        <div class="p-3 rounded-xl border border-slate-100 bg-white">
                            <span class="text-slate-400 block text-[10px] uppercase font-bold">Phone</span>
                            <span class="font-semibold text-slate-800 mt-0.5 block">${t.phone}</span>
                        </div>
                        <div class="p-3 rounded-xl border border-slate-100 bg-white">
                            <span class="text-slate-400 block text-[10px] uppercase font-bold">Lease Start</span>
                            <span class="font-semibold text-slate-800 mt-0.5 block">${t.leaseStart}</span>
                        </div>
                    </div>

                    <div>
                        <h4 class="text-xs font-bold text-slate-700 mb-2">Payment History (${tenantPayments.length})</h4>
                        <div class="space-y-2 max-h-36 overflow-y-auto app-scroll">
                            ${tenantPayments.length === 0 ? '<p class="text-xs text-slate-400">No payment records yet.</p>' : tenantPayments.map(p => `
                                <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 text-xs">
                                    <div>
                                        <span class="font-semibold text-slate-800">${formatMonthLabel(p.month)}</span>
                                        <span class="block text-[10px] text-slate-500">${p.method !== '-' ? p.method + ' • ' + p.paymentDate : 'Awaiting payment'}</span>
                                    </div>
                                    <div class="text-right">
                                        <span class="font-bold text-slate-900">${formatCurrency(p.amountPaid)}</span>
                                        <span class="block text-[10px] font-semibold ${p.status === 'Paid' ? 'text-emerald-600' : 'text-amber-600'}">${p.status}</span>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="flex gap-2 pt-2 border-t border-slate-100">
                        <button onclick="openTenantModal('${t.id}')" class="flex-1 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 font-semibold text-xs hover:bg-indigo-100 transition">
                            Edit Info
                        </button>
                        <button onclick="deleteTenant('${t.id}')" class="py-2.5 px-4 rounded-xl bg-rose-50 text-rose-600 font-semibold text-xs hover:bg-rose-100 transition">
                            Remove
                        </button>
                    </div>
                </div>
            `);
        }

        function deleteTenant(id) {
            const t = getTenantById(id);
            showConfirmModal(
                'Remove Tenant?',
                `Are you sure you want to remove ${t.name} (${t.unit}) from the directory?`,
                () => {
                    state.tenants = state.tenants.filter(item => item.id !== id);
                    logActivity(`Removed tenant ${t.name}`, 'tenant');
                    saveState();
                    renderCurrentView();
                    showToast('Tenant removed', 'info');
                }
            );
        }

        // ==========================================
        // 3. RENTAL PAYMENT TRACKING MODULE
        // ==========================================
        function renderPayments(container) {
            const months = getAvailableMonths();
            const monthPayments = state.payments.filter(p => p.month === paymentMonthFilter);
            const filtered = monthPayments.filter(p => {
                if (paymentFilter === 'All') return true;
                if (paymentFilter === 'Unpaid/Overdue') return p.status === 'Unpaid' || p.status === 'Overdue';
                return p.status === paymentFilter;
            });

            const totalCollected = monthPayments.reduce((s, p) => s + Number(p.amountPaid), 0);
            const totalDue = monthPayments.reduce((s, p) => s + Number(p.amountDue), 0);

            container.innerHTML = `
                <div class="animate-view space-y-3.5">
                    <!-- Month Selector + Record Payment CTA -->
                    <div class="flex items-center justify-between gap-2">
                        <select onchange="setPaymentMonth(this.value)" class="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                            ${months.map(m => `<option value="${m}" ${m === paymentMonthFilter ? 'selected' : ''}>${formatMonthLabel(m)}</option>`).join('')}
                        </select>
                        <button onclick="openPaymentModal()" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition active:scale-95">
                            <i data-lucide="plus-circle" class="w-4 h-4"></i>
                            <span>Record Payment</span>
                        </button>
                    </div>

                    <!-- Mini Summary Strip -->
                    <div class="bg-white rounded-2xl p-3.5 border border-slate-100 shadow-sm flex items-center justify-between">
                        <div>
                            <span class="text-[10px] font-bold uppercase text-slate-400">Collected</span>
                            <p class="text-base font-extrabold text-emerald-600">${formatCurrency(totalCollected)}</p>
                        </div>
                        <div class="h-8 w-px bg-slate-100"></div>
                        <div class="text-right">
                            <span class="text-[10px] font-bold uppercase text-slate-400">Balance Due</span>
                            <p class="text-base font-extrabold text-slate-800">${formatCurrency(Math.max(0, totalDue - totalCollected))}</p>
                        </div>
                    </div>

                    <!-- Status Filter Pills -->
                    <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                        ${['All', 'Paid', 'Partial', 'Unpaid/Overdue'].map(f => `
                            <button onclick="setPaymentFilter('${f}')" class="px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${paymentFilter === f ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'}">
                                ${f}
                            </button>
                        `).join('')}
                    </div>

                    <!-- Payment Ledger List -->
                    <div class="space-y-3">
                        ${filtered.length === 0 ? `
                            <div class="bg-white rounded-2xl p-8 text-center border border-slate-100">
                                <p class="text-sm font-semibold text-slate-700">No payment records in this filter</p>
                                <p class="text-xs text-slate-400 mt-1">Switch filter tabs or log a new rent payment.</p>
                            </div>
                        ` : filtered.map(p => {
                            const t = getTenantById(p.tenantId);
                            const balance = Math.max(0, p.amountDue - p.amountPaid);
                            const badgeStyles = {
                                'Paid': 'bg-emerald-50 text-emerald-700 border-emerald-200',
                                'Partial': 'bg-amber-50 text-amber-700 border-amber-200',
                                'Overdue': 'bg-rose-50 text-rose-700 border-rose-200',
                                'Unpaid': 'bg-slate-100 text-slate-600 border-slate-200'
                            };
                            return `
                            <div class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-3">
                                <div class="flex items-start justify-between gap-2">
                                    <div>
                                        <h4 class="text-sm font-bold text-slate-900">${t.name}</h4>
                                        <p class="text-xs text-slate-500">${t.unit}</p>
                                    </div>
                                    <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${badgeStyles[p.status] || badgeStyles['Unpaid']}">
                                        ${p.status}
                                    </span>
                                </div>

                                <div class="grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-xl text-xs">
                                    <div>
                                        <span class="text-[10px] text-slate-400 block">Rent Due</span>
                                        <span class="font-bold text-slate-800">${formatCurrency(p.amountDue)}</span>
                                    </div>
                                    <div>
                                        <span class="text-[10px] text-slate-400 block">Paid</span>
                                        <span class="font-bold text-emerald-600">${formatCurrency(p.amountPaid)}</span>
                                    </div>
                                    <div>
                                        <span class="text-[10px] text-slate-400 block">Balance</span>
                                        <span class="font-bold ${balance > 0 ? 'text-rose-600' : 'text-slate-500'}">${formatCurrency(balance)}</span>
                                    </div>
                                </div>

                                <div class="flex items-center justify-between pt-1">
                                    <div class="text-[11px] text-slate-500">
                                        ${p.amountPaid > 0
                                            ? `<span>Via <strong>${p.method}</strong> • ${p.paymentDate}</span>`
                                            : `<span>No payment recorded yet</span>`
                                        }
                                    </div>
                                    <div class="flex items-center gap-1.5">
                                        ${p.amountPaid > 0 ? `
                                            <button onclick="openReceiptModal('${p.id}')" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold flex items-center gap-1 transition">
                                                <i data-lucide="receipt" class="w-3.5 h-3.5"></i> Receipt
                                            </button>
                                        ` : ''}
                                        ${p.status !== 'Paid' ? `
                                            <button onclick="quickMarkPaid('${p.id}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold transition active:scale-95">
                                                Mark Paid
                                            </button>
                                        ` : ''}
                                    </div>
                                </div>
                            </div>`;
                        }).join('')}
                    </div>
                </div>
            `;
        }

        function setPaymentMonth(m) {
            paymentMonthFilter = m;
            renderCurrentView();
        }

        function setPaymentFilter(f) {
            paymentFilter = f;
            renderCurrentView();
        }

        function quickMarkPaid(paymentId) {
            const p = state.payments.find(item => item.id === paymentId);
            if (!p) return;
            const t = getTenantById(p.tenantId);

            p.amountPaid = p.amountDue;
            p.status = 'Paid';
            p.method = p.method !== '-' ? p.method : 'GCash / Transfer';
            p.paymentDate = '2026-12-10';
            p.reference = p.reference || ('REF-' + Math.floor(100000 + Math.random() * 900000));

            logActivity(`Marked ${t.name}'s ${formatShortMonth(p.month)} rent as Paid (${formatCurrency(p.amountDue)})`, 'payment');
            saveState();
            renderCurrentView();
            showToast(`Rent marked as Paid for ${t.name}`, 'success');
            openReceiptModal(p.id);
        }

        function openPaymentModal() {
            const firstTenant = state.tenants[0];
            openModal('Log Rental Payment', `
                <form onsubmit="savePaymentForm(event)" class="space-y-3.5">
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Select Tenant *</label>
                        <select id="pay-tenant-select" name="tenantId" onchange="prefillTenantRent(this.value)" required class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                            ${state.tenants.map(t => `<option value="${t.id}">${t.name} (${t.unit})</option>`).join('')}
                        </select>
                    </div>
                    <div class="grid grid-cols-2 gap-2.5">
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Month Covered *</label>
                            <input type="month" name="month" required value="${paymentMonthFilter}" class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Payment Date *</label>
                            <input type="date" name="paymentDate" required value="2026-12-10" class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-2.5">
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Amount Paid (₱) *</label>
                            <input id="pay-amount-input" type="number" name="amountPaid" required min="1" step="50" value="${firstTenant ? firstTenant.monthlyRent : 12000}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Payment Method</label>
                            <select name="method" class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                                <option value="GCash">GCash</option>
                                <option value="Bank Transfer">Bank Transfer</option>
                                <option value="Cash">Cash</option>
                                <option value="Maya">Maya</option>
                                <option value="Card">Debit / Credit Card</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Reference / OR Number</label>
                        <input type="text" name="reference" placeholder="e.g., GC-9012841 or OR-1088" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                    </div>
                    <div class="pt-2 flex gap-2">
                        <button type="button" onclick="closeModal()" class="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
                        <button type="submit" class="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 shadow-sm">Save Payment</button>
                    </div>
                </form>
            `);
        }

        function prefillTenantRent(tenantId) {
            const t = getTenantById(tenantId);
            const input = document.getElementById('pay-amount-input');
            if (input && t) input.value = t.monthlyRent;
        }

        function savePaymentForm(e) {
            e.preventDefault();
            const fd = new FormData(e.target);
            const tenantId = fd.get('tenantId');
            const month = fd.get('month');
            const amountPaid = Number(fd.get('amountPaid'));
            const method = fd.get('method');
            const paymentDate = fd.get('paymentDate');
            const reference = fd.get('reference').trim() || ('OR-' + Math.floor(1000 + Math.random() * 9000));

            const tenant = getTenantById(tenantId);
            let existing = state.payments.find(p => p.tenantId === tenantId && p.month === month);

            let targetPaymentId = '';
            if (existing) {
                existing.amountPaid = Number(existing.amountPaid) + amountPaid;
                existing.method = method;
                existing.paymentDate = paymentDate;
                existing.reference = reference;
                existing.status = existing.amountPaid >= existing.amountDue ? 'Paid' : 'Partial';
                targetPaymentId = existing.id;
            } else {
                const due = tenant.monthlyRent || amountPaid;
                targetPaymentId = 'p_' + Date.now();
                state.payments.unshift({
                    id: targetPaymentId,
                    tenantId,
                    month,
                    amountDue: due,
                    amountPaid,
                    status: amountPaid >= due ? 'Paid' : 'Partial',
                    method,
                    paymentDate,
                    reference
                });
            }

            paymentMonthFilter = month;
            logActivity(`Logged ${formatCurrency(amountPaid)} payment from ${tenant.name} (${method})`, 'payment');
            saveState();
            closeModal();
            renderCurrentView();
            showToast('Payment recorded successfully!', 'success');
            openReceiptModal(targetPaymentId);
        }

        function openReceiptModal(paymentId) {
            const p = state.payments.find(item => item.id === paymentId);
            if (!p) return;
            const t = getTenantById(p.tenantId);
            const bal = Math.max(0, p.amountDue - p.amountPaid);

            openModal('Official Payment Receipt', `
                <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3 relative overflow-hidden">
                    <div class="flex items-center justify-between border-b border-dashed border-slate-300 pb-3">
                        <div>
                            <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-600">PropTrack Verified</span>
                            <h3 class="text-base font-extrabold text-slate-900">RENT RECEIPT</h3>
                        </div>
                        <div class="w-9 h-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                            <i data-lucide="check" class="w-5 h-5"></i>
                        </div>
                    </div>

                    <div class="text-center py-2">
                        <span class="text-[11px] text-slate-500">Amount Paid</span>
                        <div class="text-2xl font-extrabold text-slate-900">${formatCurrency(p.amountPaid)}</div>
                        <span class="inline-block mt-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${p.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}">
                            ${p.status.toUpperCase()}
                        </span>
                    </div>

                    <div class="space-y-2 text-xs border-t border-dashed border-slate-300 pt-3">
                        <div class="flex justify-between"><span class="text-slate-500">Tenant:</span><span class="font-bold text-slate-800">${t.name}</span></div>
                        <div class="flex justify-between"><span class="text-slate-500">Unit:</span><span class="font-semibold text-slate-800">${t.unit}</span></div>
                        <div class="flex justify-between"><span class="text-slate-500">Period Covered:</span><span class="font-semibold text-slate-800">${formatMonthLabel(p.month)}</span></div>
                        <div class="flex justify-between"><span class="text-slate-500">Payment Date:</span><span class="font-semibold text-slate-800">${p.paymentDate || '2026-12-10'}</span></div>
                        <div class="flex justify-between"><span class="text-slate-500">Method:</span><span class="font-semibold text-slate-800">${p.method}</span></div>
                        <div class="flex justify-between"><span class="text-slate-500">Reference #:</span><span class="font-mono font-semibold text-slate-800">${p.reference || 'N/A'}</span></div>
                        <div class="flex justify-between pt-1 border-t border-slate-200"><span class="text-slate-500">Remaining Balance:</span><span class="font-bold ${bal > 0 ? 'text-rose-600' : 'text-emerald-600'}">${formatCurrency(bal)}</span></div>
                    </div>
                </div>

                <div class="flex gap-2 pt-2">
                    <button onclick="copyReceiptText('${p.id}')" class="flex-1 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-slate-800 transition">
                        <i data-lucide="copy" class="w-3.5 h-3.5"></i> Copy Receipt
                    </button>
                    <button onclick="closeModal()" class="py-2.5 px-4 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Done</button>
                </div>
            `);
        }

        function copyReceiptText(paymentId) {
            const p = state.payments.find(item => item.id === paymentId);
            const t = getTenantById(p.tenantId);
            const text = `RENT RECEIPT - PropTrack\nTenant: ${t.name} (${t.unit})\nMonth: ${formatMonthLabel(p.month)}\nAmount Paid: ${formatCurrency(p.amountPaid)}\nStatus: ${p.status}\nMethod: ${p.method}\nRef #: ${p.reference}`;

            const ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            showToast('Receipt copied to clipboard!', 'success');
        }

        // ==========================================
        // 4. MAINTENANCE REQUESTS MODULE
        // ==========================================
        function renderMaintenance(container) {
            const filtered = state.maintenance.filter(m => maintStatusFilter === 'All' || m.status === maintStatusFilter);

            container.innerHTML = `
                <div class="animate-view space-y-3.5">
                    <!-- Header + Log Request Button -->
                    <div class="flex items-center justify-between">
                        <div>
                            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400">Repair Tickets</h3>
                        </div>
                        <button onclick="openMaintenanceModal()" class="bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition active:scale-95">
                            <i data-lucide="plus" class="w-4 h-4"></i>
                            <span>Log Request</span>
                        </button>
                    </div>

                    <!-- Status Filter Chips -->
                    <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                        ${['All', 'Open', 'In Progress', 'Resolved'].map(st => {
                            const count = st === 'All' ? state.maintenance.length : state.maintenance.filter(m => m.status === st).length;
                            return `
                            <button onclick="setMaintFilter('${st}')" class="px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${maintStatusFilter === st ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'}">
                                ${st} (${count})
                            </button>`;
                        }).join('')}
                    </div>

                    <!-- Tickets List -->
                    <div class="space-y-3">
                        ${filtered.length === 0 ? `
                            <div class="bg-white rounded-2xl p-8 text-center border border-slate-100">
                                <p class="text-sm font-semibold text-slate-700">No maintenance tickets here</p>
                                <p class="text-xs text-slate-400 mt-1">All clear in this category!</p>
                            </div>
                        ` : filtered.map(m => {
                            const t = getTenantById(m.tenantId);
                            const prioBadge = {
                                'High': 'bg-rose-50 text-rose-700 border-rose-200',
                                'Medium': 'bg-amber-50 text-amber-700 border-amber-200',
                                'Low': 'bg-slate-100 text-slate-600 border-slate-200'
                            }[m.priority] || 'bg-slate-100 text-slate-600';

                            const statusBadge = {
                                'Open': 'bg-rose-600 text-white',
                                'In Progress': 'bg-amber-500 text-white',
                                'Resolved': 'bg-emerald-600 text-white'
                            }[m.status];

                            const nextAction = {
                                'Open': { label: 'Start Work', next: 'In Progress', btnClass: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
                                'In Progress': { label: 'Mark Resolved', next: 'Resolved', btnClass: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' },
                                'Resolved': { label: 'Reopen', next: 'Open', btnClass: 'bg-slate-100 text-slate-600 hover:bg-slate-200' }
                            }[m.status];

                            return `
                            <div class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-2.5">
                                <div class="flex items-start justify-between gap-2">
                                    <div class="flex items-center gap-1.5 flex-wrap">
                                        <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700">${m.category}</span>
                                        <span class="text-[10px] font-bold px-2 py-0.5 rounded-md border ${prioBadge}">${m.priority} Priority</span>
                                    </div>
                                    <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full ${statusBadge} shrink-0">${m.status}</span>
                                </div>

                                <div>
                                    <h4 class="text-sm font-bold text-slate-900">${m.title}</h4>
                                    <p class="text-xs text-slate-600 mt-1 leading-relaxed">${m.description}</p>
                                </div>

                                <div class="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                                    <div class="text-[11px] text-slate-500 min-w-0 truncate">
                                        <span class="font-semibold text-slate-700">${t.unit}</span> • ${m.createdAt}
                                    </div>
                                    <button onclick="cycleMaintStatus('${m.id}', '${nextAction.next}')" class="shrink-0 px-3 py-1.5 rounded-xl text-[11px] font-bold transition active:scale-95 ${nextAction.btnClass}">
                                        ${nextAction.label}
                                    </button>
                                </div>
                            </div>`;
                        }).join('')}
                    </div>
                </div>
            `;
        }

        function setMaintFilter(st) {
            maintStatusFilter = st;
            renderCurrentView();
        }

        function cycleMaintStatus(id, nextStatus) {
            const ticket = state.maintenance.find(m => m.id === id);
            if (!ticket) return;
            ticket.status = nextStatus;
            logActivity(`Repair "${ticket.title}" marked as ${nextStatus}`, 'maintenance');
            saveState();
            renderCurrentView();
            showToast(`Ticket moved to ${nextStatus}`, 'success');
        }

        function openMaintenanceModal() {
            openModal('Submit Maintenance Request', `
                <form onsubmit="saveMaintenanceForm(event)" class="space-y-3.5">
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Unit / Tenant *</label>
                        <select name="tenantId" required class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                            ${state.tenants.map(t => `<option value="${t.id}">${t.unit} — ${t.name}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Issue Title *</label>
                        <input type="text" name="title" required placeholder="e.g., Broken Faucet or AC Leak" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                    </div>
                    <div class="grid grid-cols-2 gap-2.5">
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                            <select name="category" class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                                <option value="Plumbing">Plumbing</option>
                                <option value="Electrical">Electrical</option>
                                <option value="Appliance">Appliance</option>
                                <option value="General">General</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Priority Level</label>
                            <select name="priority" class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                                <option value="Low">Low</option>
                                <option value="Medium" selected>Medium</option>
                                <option value="High">High / Urgent</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Issue Description *</label>
                        <textarea name="description" rows="3" required placeholder="Describe the problem and access details..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"></textarea>
                    </div>
                    <div class="pt-2 flex gap-2">
                        <button type="button" onclick="closeModal()" class="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
                        <button type="submit" class="flex-1 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 shadow-sm">Submit Ticket</button>
                    </div>
                </form>
            `);
        }

        function saveMaintenanceForm(e) {
            e.preventDefault();
            const fd = new FormData(e.target);
            const tenantId = fd.get('tenantId');
            const title = fd.get('title').trim();
            const category = fd.get('category');
            const priority = fd.get('priority');
            const description = fd.get('description').trim();

            const t = getTenantById(tenantId);
            state.maintenance.unshift({
                id: 'm_' + Date.now(),
                tenantId,
                title,
                category,
                priority,
                description,
                status: 'Open',
                createdAt: '2026-12-10'
            });

            logActivity(`New repair ticket: ${title} (${t.unit})`, 'maintenance');
            saveState();
            closeModal();
            renderCurrentView();
            showToast('Maintenance request logged!', 'success');
        }

        // ==========================================
        // 5. MONTHLY INCOME REPORTS MODULE
        // ==========================================
        function renderReports(container) {
            const months = getAvailableMonths();
            const records = state.payments.filter(p => p.month === reportSelectedMonth);

            const totalBilled = records.reduce((s, p) => s + Number(p.amountDue), 0);
            const totalCollected = records.reduce((s, p) => s + Number(p.amountPaid), 0);
            const outstanding = Math.max(0, totalBilled - totalCollected);
            const collectionRate = totalBilled > 0 ? Math.round((totalCollected / totalBilled) * 100) : 0;

            // Trend Data across available months (chronological)
            const trendMonths = [...months].reverse();
            const trendData = trendMonths.map(m => {
                const list = state.payments.filter(p => p.month === m);
                const billed = list.reduce((s, p) => s + Number(p.amountDue), 0);
                const collected = list.reduce((s, p) => s + Number(p.amountPaid), 0);
                return { month: m, label: formatShortMonth(m), billed, collected };
            });
            const maxBarVal = Math.max(...trendData.map(d => Math.max(d.billed, d.collected)), 1);

            container.innerHTML = `
                <div class="animate-view space-y-4">
                    <!-- Month Selector + Export CSV -->
                    <div class="flex items-center justify-between gap-2">
                        <select onchange="setReportMonth(this.value)" class="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                            ${months.map(m => `<option value="${m}" ${m === reportSelectedMonth ? 'selected' : ''}>${formatMonthLabel(m)}</option>`).join('')}
                        </select>
                        <button onclick="exportMonthlyCSV()" class="bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition active:scale-95">
                            <i data-lucide="download" class="w-3.5 h-3.5"></i>
                            <span>Export CSV</span>
                        </button>
                    </div>

                    <!-- Financial Breakdown Card -->
                    <div class="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4">
                        <div class="flex items-center justify-between">
                            <div>
                                <span class="text-[11px] font-semibold text-slate-400 uppercase">Net Collected Income</span>
                                <h2 class="text-2xl font-extrabold text-slate-900 mt-0.5">${formatCurrency(totalCollected)}</h2>
                            </div>
                            <div class="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex flex-col items-center justify-center">
                                <span class="text-sm font-extrabold text-emerald-700">${collectionRate}%</span>
                                <span class="text-[9px] font-bold uppercase text-emerald-600">Rate</span>
                            </div>
                        </div>

                        <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
                            <div class="bg-slate-50 p-3 rounded-2xl">
                                <span class="text-slate-400 text-[10px] font-bold uppercase block">Total Billed</span>
                                <span class="text-sm font-bold text-slate-800 mt-0.5 block">${formatCurrency(totalBilled)}</span>
                            </div>
                            <div class="bg-rose-50/70 p-3 rounded-2xl">
                                <span class="text-rose-400 text-[10px] font-bold uppercase block">Uncollected</span>
                                <span class="text-sm font-bold text-rose-600 mt-0.5 block">${formatCurrency(outstanding)}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Visual Monthly Collection Bar Chart -->
                    <div class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="text-xs font-bold text-slate-800">Monthly Income Trend</h3>
                            <div class="flex items-center gap-3 text-[10px] font-semibold">
                                <span class="flex items-center gap-1 text-slate-500"><span class="w-2 h-2 rounded-full bg-slate-200"></span> Billed</span>
                                <span class="flex items-center gap-1 text-indigo-600"><span class="w-2 h-2 rounded-full bg-indigo-600"></span> Collected</span>
                            </div>
                        </div>

                        <div class="grid grid-cols-${trendData.length} gap-3 items-end h-36 pt-4 px-2 border-b border-slate-100">
                            ${trendData.map(d => {
                                const billedH = Math.round((d.billed / maxBarVal) * 100);
                                const collH = Math.round((d.collected / maxBarVal) * 100);
                                const isSelected = d.month === reportSelectedMonth;
                                return `
                                <div onclick="setReportMonth('${d.month}')" class="flex flex-col items-center h-full justify-end cursor-pointer group">
                                    <span class="text-[10px] font-bold text-slate-600 mb-1">${Math.round(d.collected / 1000)}k</span>
                                    <div class="w-full max-w-[44px] h-24 flex items-end justify-center gap-1">
                                        <div class="w-3.5 bg-slate-200 rounded-t-md transition-all" style="height: ${billedH}%"></div>
                                        <div class="w-3.5 ${isSelected ? 'bg-indigo-600' : 'bg-indigo-400 group-hover:bg-indigo-500'} rounded-t-md transition-all" style="height: ${collH}%"></div>
                                    </div>
                                </div>`;
                            }).join('')}
                        </div>
                        <div class="grid grid-cols-${trendData.length} gap-3 pt-2 px-2 text-center">
                            ${trendData.map(d => `
                                <span class="text-[11px] font-bold ${d.month === reportSelectedMonth ? 'text-indigo-600' : 'text-slate-400'}">${d.label}</span>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Unit-by-Unit Statement Breakdown -->
                    <div class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                        <div class="flex items-center justify-between mb-3">
                            <h3 class="text-xs font-bold text-slate-800">Unit Breakdown (${formatShortMonth(reportSelectedMonth)})</h3>
                            <button onclick="openPrintableSummary()" class="text-[11px] font-semibold text-indigo-600 hover:underline">Summary View</button>
                        </div>
                        <div class="divide-y divide-slate-100">
                            ${records.map(r => {
                                const t = getTenantById(r.tenantId);
                                return `
                                <div class="py-2.5 flex items-center justify-between text-xs">
                                    <div>
                                        <p class="font-bold text-slate-800">${t.unit}</p>
                                        <p class="text-[11px] text-slate-500">${t.name}</p>
                                    </div>
                                    <div class="text-right">
                                        <p class="font-bold text-slate-900">${formatCurrency(r.amountPaid)} <span class="text-slate-400 font-normal">/ ${formatCurrency(r.amountDue)}</span></p>
                                        <span class="text-[10px] font-semibold ${r.status === 'Paid' ? 'text-emerald-600' : (r.status === 'Partial' ? 'text-amber-600' : 'text-rose-600')}">${r.status}</span>
                                    </div>
                                </div>`;
                            }).join('')}
                        </div>
                    </div>
                </div>
            `;
        }

        function setReportMonth(m) {
            reportSelectedMonth = m;
            renderCurrentView();
        }

        function exportMonthlyCSV() {
            const records = state.payments.filter(p => p.month === reportSelectedMonth);
            const rows = [
                ['Month', 'Unit', 'Tenant Name', 'Amount Due', 'Amount Paid', 'Balance', 'Status', 'Method', 'Date', 'Reference']
            ];
            records.forEach(p => {
                const t = getTenantById(p.tenantId);
                rows.push([
                    p.month,
                    `"${t.unit}"`,
                    `"${t.name}"`,
                    p.amountDue,
                    p.amountPaid,
                    Math.max(0, p.amountDue - p.amountPaid),
                    p.status,
                    p.method,
                    p.paymentDate || 'N/A',
                    p.reference || 'N/A'
                ]);
            });

            const csvContent = 'data:text/csv;charset=utf-8,' + rows.map(e => e.join(',')).join('\n');
            const encodedUri = encodeURI(csvContent);
            const link = document.createElement('a');
            link.setAttribute('href', encodedUri);
            link.setAttribute('download', `PropTrack_Income_Report_${reportSelectedMonth}.csv`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            showToast(`Exported ${formatMonthLabel(reportSelectedMonth)} CSV report`, 'success');
        }

        function openPrintableSummary() {
            const records = state.payments.filter(p => p.month === reportSelectedMonth);
            const totalBilled = records.reduce((s, p) => s + Number(p.amountDue), 0);
            const totalCollected = records.reduce((s, p) => s + Number(p.amountPaid), 0);

            openModal(`Income Statement: ${formatMonthLabel(reportSelectedMonth)}`, `
                <div class="space-y-3 text-xs">
                    <div class="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-1.5">
                        <div class="flex justify-between"><span class="text-slate-500">Total Expected Rent:</span><span class="font-bold text-slate-900">${formatCurrency(totalBilled)}</span></div>
                        <div class="flex justify-between"><span class="text-slate-500">Total Collected:</span><span class="font-bold text-emerald-600">${formatCurrency(totalCollected)}</span></div>
                        <div class="flex justify-between border-t border-slate-200 pt-1.5"><span class="text-slate-500">Outstanding Balance:</span><span class="font-bold text-rose-600">${formatCurrency(Math.max(0, totalBilled - totalCollected))}</span></div>
                    </div>
                    <div class="space-y-2">
                        ${records.map(r => {
                            const t = getTenantById(r.tenantId);
                            return `
                            <div class="flex justify-between items-center p-2.5 rounded-xl border border-slate-100">
                                <div>
                                    <div class="font-bold text-slate-800">${t.name}</div>
                                    <div class="text-[10px] text-slate-500">${t.unit} • ${r.status}</div>
                                </div>
                                <div class="font-bold text-slate-900">${formatCurrency(r.amountPaid)}</div>
                            </div>`;
                        }).join('')}
                    </div>
                    <button onclick="exportMonthlyCSV()" class="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-700 transition">
                        Download Spreadsheet (.CSV)
                    </button>
                </div>
            `);
        }

        // ==========================================
        // SHARED MODALS, QUICK MENU & TOAST SYSTEM
        // ==========================================
        function openQuickAddMenu() {
            openModal('Quick Create', `
                <div class="grid grid-cols-1 gap-2.5">
                    <button onclick="openTenantModal()" class="flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 transition text-left">
                        <div class="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                            <i data-lucide="user-plus" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <h4 class="text-sm font-bold text-slate-900">Register New Tenant</h4>
                            <p class="text-xs text-slate-500">Assign unit, monthly rent & lease start date</p>
                        </div>
                    </button>
                    <button onclick="openPaymentModal()" class="flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 transition text-left">
                        <div class="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                            <i data-lucide="wallet" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <h4 class="text-sm font-bold text-slate-900">Log Rental Payment</h4>
                            <p class="text-xs text-slate-500">Record cash, GCash, or bank transfer</p>
                        </div>
                    </button>
                    <button onclick="openMaintenanceModal()" class="flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 transition text-left">
                        <div class="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0">
                            <i data-lucide="wrench" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <h4 class="text-sm font-bold text-slate-900">Submit Maintenance Request</h4>
                            <p class="text-xs text-slate-500">Log plumbing, electrical, or unit repairs</p>
                        </div>
                    </button>
                </div>
            `);
        }

        function openModal(title, bodyHTML) {
            document.getElementById('modal-title').textContent = title;
            document.getElementById('modal-body').innerHTML = bodyHTML;
            const backdrop = document.getElementById('modal-backdrop');
            backdrop.classList.remove('hidden');
            lucide.createIcons();
        }

        function closeModal() {
            document.getElementById('modal-backdrop').classList.add('hidden');
        }

        function closeModalOnBackdrop(e) {
            if (e.target.id === 'modal-backdrop') {
                closeModal();
            }
        }

        function showConfirmModal(title, message, onConfirm) {
            openModal(title, `
                <p class="text-xs text-slate-600 leading-relaxed">${message}</p>
                <div class="flex gap-2 pt-3">
                    <button onclick="closeModal()" class="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
                    <button id="confirm-action-btn" class="flex-1 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700">Confirm</button>
                </div>
            `);
            document.getElementById('confirm-action-btn').onclick = () => {
                closeModal();
                onConfirm();
            };
        }

        function showToast(message, type = 'success') {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            const colors = type === 'success'
                ? 'bg-slate-900 text-white border-slate-700'
                : 'bg-indigo-600 text-white border-indigo-500';
            toast.className = `${colors} border px-4 py-2.5 rounded-2xl shadow-lg text-xs font-semibold flex items-center gap-2 animate-modal`;
            toast.innerHTML = `<i data-lucide="${type === 'success' ? 'check-circle-2' : 'info'}" class="w-4 h-4 text-emerald-400 shrink-0"></i><span>${message}</span>`;
            container.appendChild(toast);
            lucide.createIcons();

            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(-6px)';
                toast.style.transition = 'all 0.2s ease';
                setTimeout(() => toast.remove(), 220);
            }, 2600);
        }

        // Initialize App on Load
        window.addEventListener('DOMContentLoaded', () => {
            renderCurrentView();
        });
