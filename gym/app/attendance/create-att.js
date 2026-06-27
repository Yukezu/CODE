function showCreateAttPage(){
    $.getJSON(getUrl() + "members/read-paging-mem.php?records_per_page=100", function(data){
        var mem_html = "<select name='member_id' required>";
        $.each(data.records, function(key, val){
            mem_html += "<option value='" + val.id + "'>" + val.member_no + " &mdash; " + val.first_name + " " + val.last_name + "</option>";
        });
        mem_html += "</select>";

        var html = `
            <div class='page-container'>
                <div class='page-header'>
                    <div>
                        <h1><i class='fa fa-check-circle'></i> Record Attendance</h1>
                        <p style='color:#7f8c8d; margin:5px 0 0;'>Log member check-in</p>
                    </div>
                    <button type='button' class='btn btn-primary-custom read-att-button'>
                        <i class='fa fa-arrow-left'></i> Back to List
                    </button>
                </div>

                <div class='form-card'>
                    <form id='create-att-form' action='#' method='post' border='0'>
                        <table class='w-100-pct'>
                            <tr>
                                <td><i class='fa fa-user'></i> Member</td>
                                <td>` + mem_html + `</td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-calendar'></i> Date</td>
                                <td><input type='date' name='date' value="` + getAldo() + `" required /></td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-sign-in'></i> Check-in Time</td>
                                <td><input type='time' name='check_in' value="` + getOras() + `" required /></td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-sign-out'></i> Check-out Time</td>
                                <td><input type='time' name='check_out' /></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>
                                    <button type='submit' class='btn btn-primary-custom' style='padding:12px 30px;'>
                                        <i class='fa fa-save'></i> Save Attendance
                                    </button>
                                    <button type='button' class='btn btn-primary-custom read-att-button' style='padding:12px 30px; background:#95a5a6;'>
                                        <i class='fa fa-times'></i> Cancel
                                    </button>
                                </td>
                            </tr>
                        </table>
                    </form>
                </div>
            </div>`;
        $("#app").html(html);
        changePageTitle("Record Attendance");
    });
}

$(document).ready(function(){
    $(document).on('click', '.create-att-button', function(){
        showCreateAttPage();
    });

    $(document).on('submit', '#create-att-form', function(){
        var form_data = JSON.stringify($(this).serializeObject());
        $.ajax({
            url: getUrl() + "attendance/create-rec-att.php",
            type: "POST",
            contentType: 'application/json',
            data: form_data,
            success: function(){
                bootbox.alert({
                    title: "<i class='fa fa-check-circle' style='color:#2ecc71;'></i> Success",
                    message: "Attendance was recorded successfully!"
                });
                showAttFirstPage();
            },
            error: function(xhr, resp, text){
                bootbox.alert({
                    title: "<i class='fa fa-exclamation-triangle' style='color:#e74c3c;'></i> Error",
                    message: "Unable to record attendance."
                });
                console.log(xhr, resp, text);
            }
        });
        return false;
    });
});