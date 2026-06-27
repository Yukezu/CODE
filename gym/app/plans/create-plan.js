function showCreatePlanPage(){
    var html = `
        <div class='page-container'>
            <div class='page-header'>
                <div>
                    <h1><i class='fa fa-plus-circle'></i> Add New Plan</h1>
                    <p style='color:#7f8c8d; margin:5px 0 0;'>Create a new membership plan</p>
                </div>
                <button type='button' class='btn btn-primary-custom read-plan-button'>
                    <i class='fa fa-arrow-left'></i> Back to List
                </button>
            </div>

            <div class='form-card'>
                <form id='create-plan-form' action='#' method='post' border='0'>
                    <table class='w-100-pct'>
                        <tr>
                            <td><i class='fa fa-tag'></i> Plan Name</td>
                            <td><input type='text' name='plan_name' placeholder='e.g., Monthly Premium' required /></td>
                        </tr>
                        <tr>
                            <td><i class='fa fa-clock-o'></i> Duration (months)</td>
                            <td><input type='number' name='duration_months' min='1' placeholder='1' required /></td>
                        </tr>
                        <tr>
                            <td><i class='fa fa-money'></i> Price (₱)</td>
                            <td><input type='number' name='price' min='0' step='0.01' placeholder='0.00' required /></td>
                        </tr>
                        <tr>
                            <td><i class='fa fa-info-circle'></i> Description</td>
                            <td><textarea name='description' rows='3' placeholder='Plan details and benefits'></textarea></td>
                        </tr>
                        <tr>
                            <td></td>
                            <td>
                                <button type='submit' class='btn btn-primary-custom' style='padding:12px 30px;'>
                                    <i class='fa fa-save'></i> Save Plan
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
    changePageTitle("Create Plan");
}

$(document).ready(function(){
    $(document).on('click', '.create-plan-button', function(){
        showCreatePlanPage();
    });

    $(document).on('submit', '#create-plan-form', function(){
        var form_data = JSON.stringify($(this).serializeObject());
        $.ajax({
            url: getUrl() + "plans/create-rec-plan.php",
            type: "POST",
            contentType: 'application/json',
            data: form_data,
            success: function(){
                bootbox.alert({
                    title: "<i class='fa fa-check-circle' style='color:#2ecc71;'></i> Success",
                    message: "Plan was created successfully!"
                });
                showPlansFirstPage();
            },
            error: function(xhr, resp, text){
                bootbox.alert({
                    title: "<i class='fa fa-exclamation-triangle' style='color:#e74c3c;'></i> Error",
                    message: "Unable to create plan. Please check your data."
                });
                console.log(xhr, resp, text);
            }
        });
        return false;
    });
});