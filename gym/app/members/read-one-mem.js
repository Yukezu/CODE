$(document).ready(function(){
    $(document).on('click', '.read-one-member-button', function(){
        var id = $(this).attr('data-id');
        $.getJSON(getUrl() + "members/read-one-mem.php?id=" + id, function(data){
            var statusClass = 'badge-active';
            if(data.status === 'Expired') statusClass = 'badge-expired';
            else if(data.status === 'Suspended') statusClass = 'badge-suspended';

            var html = `
                <div class='page-container'>
                    <div class='page-header'>
                        <div>
                            <h1><i class='fa fa-user-circle'></i> Member Details</h1>
                            <p style='color:#7f8c8d; margin:5px 0 0;'>Complete information about the member</p>
                        </div>
                        <button type='button' class='btn btn-primary-custom read-member-button'>
                            <i class='fa fa-arrow-left'></i> Back to List
                        </button>
                    </div>

                    <div class='detail-card'>
                        <div style='text-align:center; margin-bottom:30px;'>
                            <div style='width:100px; height:100px; border-radius:50%; background:linear-gradient(135deg, #667eea, #764ba2); color:white; display:flex; align-items:center; justify-content:center; font-size:40px; margin:0 auto; box-shadow:0 10px 25px rgba(102,126,234,0.4);'>
                                <i class='fa fa-user'></i>
                            </div>
                            <h2 style='margin:15px 0 5px; color:#2c3e50;'>` + data.first_name + ' ' + data.last_name + `</h2>
                            <p style='color:#7f8c8d; margin:0;'>Member ID: ` + data.member_no + `</p>
                            <div style='margin-top:10px;'><span class='` + statusClass + `'>` + data.status + `</span></div>
                        </div>

                        <div class='detail-row'>
                            <div class='detail-label'><i class='fa fa-venus-mars'></i> Gender</div>
                            <div class='detail-value'>` + data.gender + `</div>
                        </div>
                        <div class='detail-row'>
                            <div class='detail-label'><i class='fa fa-calendar'></i> Birthdate</div>
                            <div class='detail-value'>` + data.birthdate + `</div>
                        </div>
                        <div class='detail-row'>
                            <div class='detail-label'><i class='fa fa-envelope'></i> Email</div>
                            <div class='detail-value'>` + data.email + `</div>
                        </div>
                        <div class='detail-row'>
                            <div class='detail-label'><i class='fa fa-phone'></i> Mobile</div>
                            <div class='detail-value'>` + data.mobile + `</div>
                        </div>
                        <div class='detail-row'>
                            <div class='detail-label'><i class='fa fa-map-marker'></i> Address</div>
                            <div class='detail-value'>` + data.address + `</div>
                        </div>
                        <div class='detail-row'>
                            <div class='detail-label'><i class='fa fa-tag'></i> Membership Plan</div>
                            <div class='detail-value'><strong style='color:#3498db;'>` + data.plan_name + `</strong></div>
                        </div>
                        <div class='detail-row'>
                            <div class='detail-label'><i class='fa fa-calendar-plus-o'></i> Member Since</div>
                            <div class='detail-value'>` + data.membership_date + `</div>
                        </div>
                        <div class='detail-row'>
                            <div class='detail-label'><i class='fa fa-calendar-times-o'></i> Expires On</div>
                            <div class='detail-value'>` + data.expiry_date + `</div>
                        </div>
                    </div>
                </div>`;
            $("#app").html(html);
            changePageTitle("Member Details");
        });
    });
});