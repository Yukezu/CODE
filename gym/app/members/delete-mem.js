$(document).ready(function(){
    $(document).on('click', '.delete-member-button', function(){
        var id = $(this).attr('data-id');
        bootbox.confirm({
            title: "<i class='fa fa-exclamation-triangle' style='color:#e74c3c;'></i> Confirm Delete",
            message: "<h4>Are you sure you want to delete this member?</h4><p style='color:#7f8c8d;'>This action cannot be undone.</p>",
            buttons: {
                confirm: { label: '<i class="fa fa-check"></i> Yes, Delete', className: 'btn-danger' },
                cancel:  { label: '<i class="fa fa-times"></i> Cancel',  className: 'btn-default' }
            },
            callback: function (result) {
                if(result == true){
                    $.ajax({
                        url: getUrl() + "members/delete-rec-mem.php",
                        type: "POST",
                        dataType: 'json',
                        data: JSON.stringify({ id: id }),
                        success: function(){
                            showMembersFirstPage();
                        },
                        error: function(xhr, resp, text){ console.log(xhr, resp, text); }
                    });
                }
            }
        });
    });
});