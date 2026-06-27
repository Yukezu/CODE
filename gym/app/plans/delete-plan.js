$(document).ready(function(){
    $(document).on('click', '.delete-plan-button', function(){
        var id = $(this).attr('data-id');
        bootbox.confirm({
            title: "<i class='fa fa-exclamation-triangle' style='color:#e74c3c;'></i> Confirm Delete",
            message: "<h4>Are you sure you want to delete this plan?</h4>",
            buttons: {
                confirm: { label: '<i class="fa fa-check"></i> Yes, Delete', className: 'btn-danger' },
                cancel:  { label: '<i class="fa fa-times"></i> Cancel',  className: 'btn-default' }
            },
            callback: function (result) {
                if(result == true){
                    $.ajax({
                        url: getUrl() + "plans/delete-rec-plan.php",
                        type: "POST",
                        dataType: 'json',
                        data: JSON.stringify({ id: id }),
                        success: function(){ showPlansFirstPage(); },
                        error: function(xhr, resp, text){ console.log(xhr, resp, text); }
                    });
                }
            }
        });
    });
});