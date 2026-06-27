function readAttTemplate(data, keywords){
    var html = `
        <div class='page-container'>
            <div class='page-header'>
                <div>
                    <h1><i class='fa fa-calendar-check-o'></i> Attendance Log</h1>
                    <p style='color:#7f8c8d; margin:5px 0 0;'>Track member check-ins</p>
                </div>
                <div class='flex-row'>
                    <form id='search-att-form' class='search-form'>
                        <input type='text' value='` + keywords + `' name='keywords' placeholder='Search attendance...' />
                        <button type='submit'><i class='fa fa-search'></i></button>
                    </form>
                    <button type='button' class='btn btn-primary-custom create-att-button'>
                        <i class='fa fa-plus'></i> Record Attendance
                    </button>
                </div>
            </div>

            <div class='content-card' style='padding:0; overflow:hidden;'>
                <table class='table table-custom' style='margin:0;'>
                    <thead>
                        <tr>
                            <th><i class='fa fa-id-card'></i> Member No</th>
                            <th><i class='fa fa-user'></i> Member Name</th>
                            <th><i class='fa fa-calendar'></i> Date</th>
                            <th><i class='fa fa-sign-in'></i> Check-in</th>
                            <th><i class='fa fa-sign-out'></i> Check-out</th>
                            <th class='text-align-center'><i class='fa fa-cog'></i> Action</th>
                        </tr>
                    </thead>
                    <tbody>`;

    $.each(data.records, function(key, val){
        html += `
            <tr>
                <td><strong>` + val.member_no + `</strong></td>
                <td>` + val.first_name + ' ' + val.last_name + `</td>
                <td>` + val.date + `</td>
                <td>` + val.check_in + `</td>
                <td>` + (val.check_out ? val.check_out : '-') + `</td>
                <td class='text-align-center'>
                    <button type='button' class='btn btn-danger-custom delete-att-button' data-id='` + val.id + `'>
                        <i class='fa fa-trash'></i> Delete
                    </button>
                </td>
            </tr>`;
    });

    html += `</tbody></table></div>`;

    if(data.paging){
        html += "<ul class='pagination-custom'>";
        if(data.paging.current_page > 1) html += "<li><a data-page-att='" + (data.paging.current_page - 1) + "'><i class='fa fa-angle-left'></i></a></li>";
        for(var i = 1; i <= data.paging.total_pages; i++){
            var active = i === data.paging.current_page ? "class='active'" : "";
            html += "<li " + active + "><a data-page-att='" + i + "'>" + i + "</a></li>";
        }
        if(data.paging.current_page < data.paging.total_pages) html += "<li><a data-page-att='" + (data.paging.current_page + 1) + "'><i class='fa fa-angle-right'></i></a></li>";
        html += "</ul>";
    }

    html += "</div>";
    $("#app").html(html);
}