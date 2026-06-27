function readMembersTemplate(data, keywords){
    var html = `
        <div class='page-container'>
            <div class='page-header'>
                <div>
                    <h1><i class='fa fa-users'></i> Members Management</h1>
                    <p style='color:#7f8c8d; margin:5px 0 0;'>Manage gym member records</p>
                </div>
                <div class='flex-row'>
                    <form id='search-member-form' class='search-form'>
                        <input type='text' value='` + keywords + `' name='keywords' placeholder='Search members...' />
                        <button type='submit'><i class='fa fa-search'></i></button>
                    </form>
                    <button class='btn btn-primary-custom create-member-button'>
                        <i class='fa fa-plus'></i> Add Member
                    </button>
                </div>
            </div>

            <div class='content-card' style='padding:0; overflow:hidden;'>
                <table class='table table-custom' style='margin:0;'>
                    <thead>
                        <tr>
                            <th><i class='fa fa-id-card'></i> Member No</th>
                            <th><i class='fa fa-user'></i> Name</th>
                            <th><i class='fa fa-venus-mars'></i> Gender</th>
                            <th><i class='fa fa-tag'></i> Plan</th>
                            <th><i class='fa fa-circle'></i> Status</th>
                            <th class='text-align-center'><i class='fa fa-cog'></i> Actions</th>
                        </tr>
                    </thead>
                    <tbody>`;

    $.each(data.records, function(key, val){
        var statusClass = 'badge-active';
        if(val.status === 'Expired') statusClass = 'badge-expired';
        else if(val.status === 'Suspended') statusClass = 'badge-suspended';

        html += `
            <tr>
                <td><strong>` + val.member_no + `</strong></td>
                <td>` + val.first_name + ' ' + val.last_name + `</td>
                <td>` + val.gender + `</td>
                <td><span style='background:#ecf0f1; padding:4px 10px; border-radius:12px; font-size:12px;'>` + val.plan_name + `</span></td>
                <td><span class='` + statusClass + `'>` + val.status + `</span></td>
                <td class='text-align-center'>
                    <button class='btn btn-primary-custom m-r-10px read-one-member-button' data-id='` + val.id + `'>
                        <i class='fa fa-eye'></i>
                    </button>
                    <button class='btn btn-info-custom m-r-10px update-member-button' data-id='` + val.id + `'>
                        <i class='fa fa-pencil'></i>
                    </button>
                    <button class='btn btn-danger-custom delete-member-button' data-id='` + val.id + `'>
                        <i class='fa fa-trash'></i>
                    </button>
                </td>
            </tr>`;
    });

    html += `</tbody></table></div>`;

    if(data.paging){
        html += "<ul class='pagination-custom'>";
        if(data.paging.current_page > 1) html += "<li><a data-page-member='" + (data.paging.current_page - 1) + "'><i class='fa fa-angle-left'></i></a></li>";
        for(var i = 1; i <= data.paging.total_pages; i++){
            var active = i === data.paging.current_page ? "class='active'" : "";
            html += "<li " + active + "><a data-page-member='" + i + "'>" + i + "</a></li>";
        }
        if(data.paging.current_page < data.paging.total_pages) html += "<li><a data-page-member='" + (data.paging.current_page + 1) + "'><i class='fa fa-angle-right'></i></a></li>";
        html += "</ul>";
    }

    html += "</div>";
    $("#app").html(html);
}