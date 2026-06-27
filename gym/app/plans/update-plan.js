$(document).ready(function(){
    $(document).on('click', '.update-plan-button', function(){
        var id = $(this).attr('data-id');
        $.getJSON(getUrl() + "plans/read-one-plan.php?id=" + id, function(data){
            var html = `
                <div class='page-container'>
                    <div class='page-header'>
                        <div>
                            <h1><i class='fa fa-pencil'></i> Edit Plan</h1>
                            <p style='color:#7f8c8d; margin:5px 0 0;'>Update plan details</p>
                        </div>
                        <button type='button' class='btn btn-primary-custom read-plan-button'>
                            <i class='fa fa-arrow-left'></i> Back to List
                        </button>
                    </div>

                    <div class='form-card'>
                        <form id='update-plan-form' action='#' method='post' border='0'>
                            <table class='w-100-pct'>
                                <tr>
                                    <td><i class='fa fa-tag'></i> Plan Name</td>
                                    <td><input type='text' name='plan_name' value="` + data.plan_name + `" required /></td>
                                </tr>
                                <tr>
                                    <td><i class='fa fa-clock-o'></i> Duration (months)</td>
                                    <td><input type='number' name='duration_months' min='1' value="` + data.duration_months + `" required /></td>
                                </tr>
                                <tr>
                                    <td><i class='fa fa-money'></i> Price (₱)</td>
                                    <td><input type='number' name='price' min='0' step='0.01' value="` + data.price + `" required /></td>
                                </tr>
                                <tr>
                                    <td><i class='fa fa-info-circle'></i> Description</td>
                                    <td><textarea name='description' rows='3'>` + data.description + `</textarea></td>
                                </tr>
                                <tr>
                                    <td><input value="` + id + `" name='id' type='hidden' /></td>
                                    <td>
                                        <button type='submit' class='btn btn-primary-custom' style='padding:12px 30px;'>
                                            <i class='fa fa-save'></i> Update Plan
                                        </button>
                                        <button type='button' class='btn btn-primary-custom read-plan-button' style='padding:12px 30px; background:#95a5a6;'>
                                            <i class='fa fa-times'></i> Cancel
                                        </button>
                                    </td>
                                </tr>
                            </table>
                        </form>
                    </div>
                </div>`;
            $("#app").html(html);
            changePageTitle("Update Plan");
        });
    });

    $(document).on('submit', '#update-plan-form', function(){
        var form_data = JSON.stringify($(this).serializeObject());
        $.ajax({
            url: getUrl() + "plans/update-rec-plan.php",
            type: "POST",
            contentType: 'application/json',
            data: form_data,
            success: function(){
                bootbox.alert({
                    title: "<i class='fa fa-check-circle' style='color:#2ecc71;'></i> Success",
                    message: "Plan was updated successfully!"
                });
                showPlansFirstPage();
            },
            error: function(xhr, resp, text){
                bootbox.alert({
                    title: "<i class='fa fa-exclamation-triangle' style='color:#e74c3c;'></i> Error",
                    message: "Unable to update plan."
                });
                console.log(xhr, resp, text);
            }
        });
        return false;
    });
});