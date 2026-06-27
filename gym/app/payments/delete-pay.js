$(document).ready(function(){
    $(document).on('click', '.delete-pay-button', function(){
        var id = $(this).attr('data-id');
        bootbox.confirm({
            title: "<i class='fa fa-exclamation-triangle' style='color:#e74c3c;'></i> Confirm Delete",
            message: "<h4>Delete this payment?</h4>",
            buttons: {
                confirm: { label: '<i class="fa fa-check"></i> Yes, Delete', className: 'btn-danger' },
                cancel:  { label: '<i class="fa fa-times"></i> Cancel',  className: 'btn-default' }
            },
            callback: function (result) {
                if(result == true){
                    $.ajax({
                        url: getUrl() + "payments/delete-rec-pay.php",
                        type: "POST",
                        dataType: 'json',
                        data: JSON.stringify({ id: id }),
                        success: function(){ showPayFirstPage(); },
                        error: function(xhr, resp, text){ console.log(xhr, resp, text); }
                    });
                }
            }
        });
    });
});