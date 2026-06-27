$(document).ready(function(){
    showHomePage();
});

function showHomePage(){
    var home_html = `
        <div class='page-container'>
            <div class='page-header'>
                <div>
                    <h1><i class='fa fa-tachometer'></i> Dashboard</h1>
                    <p style='color:#7f8c8d; margin:5px 0 0;'>Welcome to Gym Management System</p>
                </div>
                <div style='color:#7f8c8d; font-size:13px;'>
                    <i class='fa fa-calendar'></i> <span id='current-date'></span>
                </div>
            </div>

            <div class='stats-row'>
                <div class='stat-card blue'>
                    <div class='stat-icon'><i class='fa fa-users'></i></div>
                    <div class='stat-info'>
                        <h3 id='stat-members'>0</h3>
                        <p>Total Members</p>
                    </div>
                </div>

                <div class='stat-card green'>
                    <div class='stat-icon'><i class='fa fa-tags'></i></div>
                    <div class='stat-info'>
                        <h3 id='stat-plans'>0</h3>
                        <p>Active Plans</p>
                    </div>
                </div>

                <div class='stat-card orange'>
                    <div class='stat-icon'><i class='fa fa-calendar-check-o'></i></div>
                    <div class='stat-info'>
                        <h3 id='stat-attendance'>0</h3>
                        <p>Today's Check-ins</p>
                    </div>
                </div>

                <div class='stat-card red'>
                    <div class='stat-icon'><i class='fa fa-money'></i></div>
                    <div class='stat-info'>
                        <h3 id='stat-payments'>₱0</h3>
                        <p>Total Revenue</p>
                    </div>
                </div>
            </div>

            <div class='row'>
                <div class='col-md-6'>
                    <div class='content-card'>
                        <h3 style='color:#2c3e50; margin-top:0;'>
                            <i class='fa fa-bolt'></i> Quick Actions
                        </h3>
                        <p style='color:#7f8c8d;'>Manage your gym operations</p>
                        <div style='display:flex; flex-wrap:wrap; gap:10px;'>
                            <button type='button' class='btn btn-primary-custom create-member-button'>
                                <i class='fa fa-plus'></i> Add Member
                            </button>
                            <button type='button' class='btn btn-primary-custom create-plan-button'>
                                <i class='fa fa-tag'></i> Create Plan
                            </button>
                            <button type='button' class='btn btn-primary-custom create-att-button'>
                                <i class='fa fa-check'></i> Record Attendance
                            </button>
                            <button type='button' class='btn btn-primary-custom create-pay-button'>
                                <i class='fa fa-credit-card'></i> Record Payment
                            </button>
                        </div>
                    </div>
                </div>

                <div class='col-md-6'>
                    <div class='content-card'>
                        <h3 style='color:#2c3e50; margin-top:0;'>
                            <i class='fa fa-info-circle'></i> System Features
                        </h3>
                        <ul style='list-style:none; padding:0;'>
                            <li style='padding:8px 0; border-bottom:1px solid #ecf0f1;'>
                                <i class='fa fa-check-circle' style='color:#2ecc71;'></i>
                                User Login &amp; Authentication
                            </li>
                            <li style='padding:8px 0; border-bottom:1px solid #ecf0f1;'>
                                <i class='fa fa-check-circle' style='color:#2ecc71;'></i>
                                Member Registration &amp; Profile Management
                            </li>
                            <li style='padding:8px 0; border-bottom:1px solid #ecf0f1;'>
                                <i class='fa fa-check-circle' style='color:#2ecc71;'></i>
                                Membership Plan Management
                            </li>
                            <li style='padding:8px 0; border-bottom:1px solid #ecf0f1;'>
                                <i class='fa fa-check-circle' style='color:#2ecc71;'></i>
                                Attendance Monitoring
                            </li>
                            <li style='padding:8px 0;'>
                                <i class='fa fa-check-circle' style='color:#2ecc71;'></i>
                                Payment Recording &amp; Tracking
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>

        <div class='footer-custom'>
            <i class='fa fa-copyright'></i> 2026 Gym Management System &mdash; Built with Bootstrap 3 &amp; PHP
        </div>`;

    $("#app").html(home_html);
    changePageTitle("Dashboard - Gym Management System");

    // Set current date
    var today = new Date();
    var dateStr = today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    $('#current-date').text(dateStr);

    // Preload module scripts in the background (so first navigation is instant)
    loadModuleGroup('members');
    loadModuleGroup('plans');
    loadModuleGroup('attendance');
    loadModuleGroup('payments');

    // Load dashboard stats (parallel)
    loadDashboardStats();
}

function loadDashboardStats(){
    // Fire all 4 requests in parallel instead of sequentially
    // Members count
    $.getJSON(getUrl() + "members/read-paging-mem.php?records_per_page=1", function(data){
        if(data.paging) $('#stat-members').text(data.paging.total_records);
    });

    // Plans count
    $.getJSON(getUrl() + "plans/read-all-plan.php", function(data){
        if(data.records) $('#stat-plans').text(data.records.length);
    });

    // Attendance count (today only)
    $.getJSON(getUrl() + "attendance/read-paging-att.php?records_per_page=100", function(data){
        if(data.records) {
            var today = new Date().toISOString().split('T')[0];
            var todayCount = data.records.filter(function(r){ return r.date === today; }).length;
            $('#stat-attendance').text(todayCount);
        }
    });

    // Payments total
    $.getJSON(getUrl() + "payments/read-paging-pay.php?records_per_page=100", function(data){
        if(data.records) {
            var total = data.records.reduce(function(sum, p){ return sum + parseFloat(p.amount || 0); }, 0);
            $('#stat-payments').text('₱' + total.toFixed(2));
        }
    });
}