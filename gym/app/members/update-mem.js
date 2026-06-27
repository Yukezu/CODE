$(document).ready(function(){
    $(document).on('click', '.update-member-button', function(){
        var id = $(this).attr('data-id');
        $.getJSON(getUrl() + "members/read-one-mem.php?id=" + id, function(data){
            var current_plan_id = data.plan_id;

            $.getJSON(getUrl() + "plans/read-all-plan.php", function(plans){
                var plans_html = "<select name='plan_id'>";
                $.each(plans.records, function(key, val){
                    if(val.id == current_plan_id){
                        plans_html += "<option value='" + val.id + "' selected>" + val.plan_name + " &mdash; ₱" + val.price + "</option>";
                    } else {
                        plans_html += "<option value='" + val.id + "'>" + val.plan_name + " &mdash; ₱" + val.price + "</option>";
                    }
                });
                plans_html += "</select>";

                var html = `
                    <div class='page-container'>
                        <div class='page-header'>
                            <div>
                                <h1><i class='fa fa-pencil'></i> Edit Member</h1>
                                <p style='color:#7f8c8d; margin:5px 0 0;'>Update member information</p>
                            </div>
                            <button type='button' class='btn btn-primary-custom read-member-button'>
                                <i class='fa fa-arrow-left'></i> Back to List
                            </button>
                        </div>

                        <div class='form-card'>
                            <form id='update-member-form' action='#' method='post' border='0'>
                                <table class='w-100-pct'>
                                    <tr><td><i class='fa fa-id-card'></i> Member No</td><td><input value="` + data.member_no + `" type='text' name='member_no' required /></td></tr>
                                    <tr><td><i class='fa fa-user'></i> First Name</td><td><input value="` + data.first_name + `" type='text' name='first_name' required /></td></tr>
                                    <tr><td><i class='fa fa-user'></i> Last Name</td><td><input value="` + data.last_name + `" type='text' name='last_name' required /></td></tr>
                                    <tr><td><i class='fa fa-venus-mars'></i> Gender</td>
                                        <td>
                                            <select name='gender'>
                                                <option value='Male' ` + (data.gender == 'Male' ? 'selected' : '') + `>Male</option>
                                                <option value='Female' ` + (data.gender == 'Female' ? 'selected' : '') + `>Female</option>
                                            </select>
                                        </td>
                                    </tr>
                                    <tr><td><i class='fa fa-calendar'></i> Birthdate</td><td><input value="` + data.birthdate + `" type='date' name='birthdate' /></td></tr>
                                    <tr><td><i class='fa fa-envelope'></i> Email</td><td><input value="` + data.email + `" type='email' name='email' required /></td></tr>
                                    <tr><td><i class='fa fa-phone'></i> Mobile</td><td><input value="` + data.mobile + `" type='text' name='mobile' /></td></tr>
                                    <tr><td><i class='fa fa-map-marker'></i> Address</td><td><textarea name='address' rows='2'>` + data.address + `</textarea></td></tr>
                                    <tr><td><i class='fa fa-tag'></i> Membership Plan</td><td>` + plans_html + `</td></tr>
                                    <tr><td><i class='fa fa-calendar-plus-o'></i> Membership Date</td><td><input value="` + data.membership_date + `" type='date' name='membership_date' /></td></tr>
                                    <tr><td><i class='fa fa-calendar-times-o'></i> Expiry Date</td><td><input value="` + data.expiry_date + `" type='date' name='expiry_date' /></td></tr>
                                    <tr><td><i class='fa fa-circle'></i> Status</td>
                                        <td>
                                            <select name='status'>
                                                <option value='Active' ` + (data.status == 'Active' ? 'selected' : '') + `>Active</option>
                                                <option value='Expired' ` + (data.status == 'Expired' ? 'selected' : '') + `>Expired</option>
                                                <option value='Suspended' ` + (data.status == 'Suspended' ? 'selected' : '') + `>Suspended</option>
                                            </select>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><input value="` + id + `" name='id' type='hidden' /></td>
                                        <td>
                                            <button type='submit' class='btn btn-primary-custom' style='padding:12px 30px;'>
                                                <i class='fa fa-save'></i> Update Member
                                            </button>
                                            <button type='button' class='btn btn-primary-custom read-member-button' style='padding:12px 30px; background:#95a5a6;'>
                                                <i class='fa fa-times'></i> Cancel
                                            </button>
                                        </td>
                                    </tr>
                                </table>
                            </form>
                        </div>
                    </div>`;
                $("#app").html(html);
                changePageTitle("Update Member");
            });
        });
    });

    $(document).on('submit', '#update-member-form', function(){
        var form_data = JSON.stringify($(this).serializeObject());
        $.ajax({
            url: getUrl() + "members/update-rec-mem.php",
            type: "POST",
            contentType: 'application/json',
            data: form_data,
            success: function(){
                bootbox.alert({
                    title: "<i class='fa fa-check-circle' style='color:#2ecc71;'></i> Success",
                    message: "Member was updated successfully!"
                });
                showMembersFirstPage();
            },
            error: function(xhr, resp, text){
                bootbox.alert({
                    title: "<i class='fa fa-exclamation-triangle' style='color:#e74c3c;'></i> Error",
                    message: "Unable to update member."
                });
                console.log(xhr, resp, text);
            }
        });
        return false;
    });
});