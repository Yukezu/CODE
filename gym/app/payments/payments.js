function readPaysTemplate(data, keywords){
    var html = `
        <div class='page-container'>
            <div class='page-header'>
                <div>
                    <h1><i class='fa fa-credit-card'></i> Payments</h1>
                    <p style='color:#7f8c8d; margin:5px 0 0;'>Record and view payment transactions</p>
                </div>
                <div class='flex-row'>
                    <form id='search-pay-form' class='search-form'>
                        <input type='text' value='` + keywords + `' name='keywords' placeholder='Search payments...' />
                        <button type='submit'><i class='fa fa-search'></i></button>
                    </form>
                    <button type='button' class='btn btn-primary-custom create-pay-button'>
                        <i class='fa fa-plus'></i> Record Payment
                    </button>
                </div>
            </div>

            <div class='content-card' style='padding:0; overflow:hidden;'>
                <table class='table table-custom' style='margin:0;'>
                    <thead>
                        <tr>
                            <th><i class='fa fa-id-card'></i> Member No</th>
                            <th><i class='fa fa-user'></i> Member Name</th>
                            <th><i class='fa fa-tag'></i> Plan</th>
                            <th><i class='fa fa-money'></i> Amount</th>
                            <th><i class='fa fa-credit-card'></i> Method</th>
                            <th><i class='fa fa-circle'></i> Status</th>
                            <th class='text-align-center'><i class='fa fa-cog'></i> Action</th>
                        </tr>
                    </thead>
                    <tbody>`;

    $.each(data.records, function(key, val){
        var statusClass = 'badge-paid';
        if(val.status === 'Pending') statusClass = 'badge-pending';
        else if(val.status === 'Failed') statusClass = 'badge-expired';

        html += `
            <tr>
                <td><strong>` + val.member_no + `</strong></td>
                <td>` + val.first_name + ' ' + val.last_name + `</td>
                <td>` + val.plan_name + `</td>
                <td>₱` + val.amount + `</td>
                <td>` + val.payment_method + `</td>
                <td><span class='` + statusClass + `'>` + val.status + `</span></td>
                <td class='text-align-center'>
                    <button type='button' class='btn btn-danger-custom delete-pay-button' data-id='` + val.id + `'>
                        <i class='fa fa-trash'></i> Delete
                    </button>
                </td>
            </tr>`;
    });

    html += `</tbody></table></div>`;

    if(data.paging){
        html += "<ul class='pagination-custom'>";
        if(data.paging.current_page > 1) html += "<li><a data-page-pay='" + (data.paging.current_page - 1) + "'><i class='fa fa-angle-left'></i></a></li>";
        for(var i = 1; i <= data.paging.total_pages; i++){
            var active = i === data.paging.current_page ? "class='active'" : "";
            html += "<li " + active + "><a data-page-pay='" + i + "'>" + i + "</a></li>";
        }
        if(data.paging.current_page < data.paging.total_pages) html += "<li><a data-page-pay='" + (data.paging.current_page + 1) + "'><i class='fa fa-angle-right'></i></a></li>";
        html += "</ul>";
    }

    html += "</div>";
    $("#app").html(html);
}