$(document).ready(function(){
    $(document).on('click', '.delete-att-button', function(){
        var id = $(this).attr('data-id');
        bootbox.confirm({
            title: "<i class='fa fa-exclamation-triangle' style='color:#e74c3c;'></i> Confirm Delete",
            message: "<h4>Delete this attendance record?</h4>",
            buttons: {
                confirm: { label: '<i class="fa fa-check"></i> Yes, Delete', className: 'btn-danger' },
                cancel:  { label: '<i class="fa fa-times"></i> Cancel',  className: 'btn-default' }
            },
            callback: function (result) {
                if(result == true){
                    $.ajax({
                        url: getUrl() + "attendance/delete-rec-att.php",
                        type: "POST",
                        dataType: 'json',
                        data: JSON.stringify({ id: id }),
                        success: function(){ showAttFirstPage(); },
                        error: function(xhr, resp, text){ console.log(xhr, resp, text); }
                    });
                }
            }
        });
    });
});