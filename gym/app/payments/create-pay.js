function showCreatePayPage(){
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
                        <h1><i class='fa fa-credit-card'></i> Record Payment</h1>
                        <p style='color:#7f8c8d; margin:5px 0 0;'>Record a new payment transaction</p>
                    </div>
                    <button type='button' class='btn btn-primary-custom read-pay-button'>
                        <i class='fa fa-arrow-left'></i> Back to List
                    </button>
                </div>

                <div class='form-card'>
                    <form id='create-pay-form' action='#' method='post' border='0'>
                        <table class='w-100-pct'>
                            <tr>
                                <td><i class='fa fa-user'></i> Member</td>
                                <td>` + mem_html + `</td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-money'></i> Amount (₱)</td>
                                <td><input type='number' name='amount' min='0' step='0.01' placeholder='0.00' required /></td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-calendar'></i> Payment Date</td>
                                <td><input type='date' name='payment_date' value="` + getAldo() + `" required /></td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-credit-card'></i> Payment Method</td>
                                <td>
                                    <select name='payment_method' required>
                                        <option value='Cash'>Cash</option>
                                        <option value='Credit Card'>Credit Card</option>
                                        <option value='Debit Card'>Debit Card</option>
                                        <option value='GCash'>GCash</option>
                                        <option value='Bank Transfer'>Bank Transfer</option>
                                    </select>
                                </td>
                            </tr>
                            <tr>
                                <td><i class='fa fa-circle'></i> Status</td>
                                <td>
                                    <select name='status' required>
                                        <option value='Paid' selected>Paid</option>
                                        <option value='Pending'>Pending</option>
                                        <option value='Failed'>Failed</option>
                                    </select>
                                </td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>
                                    <button type='submit' class='btn btn-primary-custom' style='padding:12px 30px;'>
                                        <i class='fa fa-save'></i> Save Payment
                                    </button>
                                    <button type='button' class='btn btn-primary-custom read-pay-button' style='padding:12px 30px; background:#95a5a6;'>
                                        <i class='fa fa-times'></i> Cancel
                                    </button>
                                </td>
                            </tr>
                        </table>
                    </form>
                </div>
            </div>`;
        $("#app").html(html);
        changePageTitle("Record Payment");
    });
}

$(document).ready(function(){
    $(document).on('click', '.create-pay-button', function(){
        showCreatePayPage();
    });

    $(document).on('submit', '#create-pay-form', function(){
        var form_data = JSON.stringify($(this).serializeObject());
        $.ajax({
            url: getUrl() + "payments/create-rec-pay.php",
            type: "POST",
            contentType: 'application/json',
            data: form_data,
            success: function(){
                bootbox.alert({
                    title: "<i class='fa fa-check-circle' style='color:#2ecc71;'></i> Success",
                    message: "Payment was recorded successfully!"
                });
                showPayFirstPage();
            },
            error: function(xhr, resp, text){
                bootbox.alert({
                    title: "<i class='fa fa-exclamation-triangle' style='color:#e74c3c;'></i> Error",
                    message: "Unable to record payment."
                });
                console.log(xhr, resp, text);
            }
        });
        return false;
    });
});