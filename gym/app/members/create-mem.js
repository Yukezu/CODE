function showCreateMemberPage(){
    $.getJSON(getUrl() + "plans/read-all-plan.php", function(data){
        var plans_html = "<select name='plan_id' class='form-control' required>";
        $.each(data.records, function(key, val){
            plans_html += "<option value='" + val.id + "'>" + val.plan_name + " &mdash; ₱" + val.price + " (" + val.duration_months + " months)</option>";
        });
        plans_html += "</select>";

        var html = `
            <div class='page-container'>
                <div class='page-header'>
                    <div>
                        <h1><i class='fa fa-user-plus'></i> Add New Member</h1>
                        <p style='color:#7f8c8d; margin:5px 0 0;'>Register a new gym member</p>
                    </div>
                    <button type='button' class='btn btn-primary-custom read-member-button'>
                        <i class='fa fa-arrow-left'></i> Back to List
                    </button>
                </div>

                <div class='form-card'>
                    <form id='create-member-form' action='#' method='post' border='0'>
                        <table class='w-100-pct'>
                            <tr>
                                <td><i class='fa fa-id-card'></i> Member No</td>
                                <td><input type='text' name='member_no' placeholder='e.g., M001' required /></td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-user'></i> First Name</td>
                                <td><input type='text' name='first_name' required /></td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-user'></i> Last Name</td>
                                <td><input type='text' name='last_name' required /></td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-venus-mars'></i> Gender</td>
                                <td>
                                    <select name='gender'>
                                        <option value='Male'>Male</option>
                                        <option value='Female'>Female</option>
                                    </select>
                                </td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-calendar'></i> Birthdate</td>
                                <td><input type='date' name='birthdate' /></td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-envelope'></i> Email</td>
                                <td><input type='email' name='email' placeholder='email@example.com' required /></td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-phone'></i> Mobile</td>
                                <td><input type='text' name='mobile' placeholder='0917xxxxxxx' /></td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-map-marker'></i> Address</td>
                                <td><textarea name='address' rows='2' placeholder='Complete home address'></textarea></td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-tag'></i> Membership Plan</td>
                                <td>` + plans_html + `</td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-calendar-plus-o'></i> Membership Date</td>
                                <td><input type='date' name='membership_date' value="` + getAldo() + `" required /></td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-calendar-times-o'></i> Expiry Date</td>
                                <td><input type='date' name='expiry_date' /></td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-circle'></i> Status</td>
                                <td>
                                    <select name='status'>
                                        <option value='Active' selected>Active</option>
                                        <option value='Expired'>Expired</option>
                                        <option value='Suspended'>Suspended</option>
                                    </select>
                                </td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>
                                    <button type='submit' class='btn btn-primary-custom' style='padding:12px 30px;'>
                                        <i class='fa fa-save'></i> Save Member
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
        changePageTitle("Add New Member");
    });
}

$(document).ready(function(){
    $(document).on('click', '.create-member-button', function(){
        showCreateMemberPage();
    });

    $(document).on('submit', '#create-member-form', function(){
        var form_data = JSON.stringify($(this).serializeObject());
        $.ajax({
            url: getUrl() + "members/create-rec-mem.php",
            type: "POST",
            contentType: 'application/json',
            data: form_data,
            success: function(){
                bootbox.alert({
                    title: "<i class='fa fa-check-circle' style='color:#2ecc71;'></i> Success",
                    message: "Member was created successfully!"
                });
                showMembersFirstPage();
            },
            error: function(xhr, resp, text){
                bootbox.alert({
                    title: "<i class='fa fa-exclamation-triangle' style='color:#e74c3c;'></i> Error",
                    message: "Unable to create member. Please check your data."
                });
                console.log(xhr, resp, text);
            }
        });
        return false;
    });
});