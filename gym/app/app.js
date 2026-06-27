$(document).ready(function(){
    var app_html=`
        <div class='container'>
            <h1 id='pagetitle'></h1>
            <div id='page-content'></div>
        </div>`;

    $("#app").html(app_html);
});

function changePageTitle(page_title){
    $('#pagetitle').text(page_title);
    document.title = page_title;
}

$.fn.serializeObject = function(){
    var o = {};
    var a = this.serializeArray();
    $.each(a, function() {
        if (o[this.name] !== undefined) {
            if (!o[this.name].push) {
                o[this.name] = [o[this.name]];
            }
            o[this.name].push(this.value || '');
        } else {
            o[this.name] = this.value || '';
        }
    });
    return o;
};

// GET URL helper — uses window.location.origin so it works on any host
function getUrl(){
    return window.location.origin + window.location.pathname.replace(/[^/]*$/, '');
}

// Lazy module loader — load a JS file only once, when first needed.
// We hold jQuery's ready event so handlers attached via $(document).ready()
// in dynamically-loaded scripts still fire after the page is "ready".
var _loadedScripts = {};
var _readyHandlers = [];

// If page is already ready, queue handler to run on next tick.
// Otherwise, fire it after jQuery's ready.
function _runAfterReady(cb){
    if(typeof jQuery === 'undefined'){ setTimeout(function(){ _runAfterReady(cb); }, 20); return; }
    if(jQuery.isReady){ cb(); }
    else { jQuery(cb); }
}

function loadModule(src, callback){
    if(_loadedScripts[src]){
        if(callback) _runAfterReady(callback);
        return;
    }
    var s = document.createElement('script');
    s.src = src;
    s.async = true;
    var finished = false;
    function done(){
        if(finished) return;
        finished = true;
        if(callback) _runAfterReady(callback);
    }
    s.onload = function(){
        _loadedScripts[src] = true;
        done();
    };
    s.onerror = function(){
        console.error('Failed to load ' + src);
        done();
    };
    document.head.appendChild(s);
}

// Pre-defined module groups for each section
var moduleGroups = {
    members: [
        'app/members/members.js',
        'app/members/read-all-mem.js',
        'app/members/read-one-mem.js',
        'app/members/create-mem.js',
        'app/members/update-mem.js',
        'app/members/delete-mem.js',
        'app/members/search-mem.js'
    ],
    plans: [
        'app/plans/plans.js',
        'app/plans/read-all-plan.js',
        'app/plans/read-one-plan.js',
        'app/plans/create-plan.js',
        'app/plans/update-plan.js',
        'app/plans/delete-plan.js',
        'app/plans/search-plan.js'
    ],
    attendance: [
        'app/attendance/attendance.js',
        'app/attendance/read-all-att.js',
        'app/attendance/create-att.js',
        'app/attendance/delete-att.js',
        'app/attendance/search-att.js'
    ],
    payments: [
        'app/payments/payments.js',
        'app/payments/read-all-pay.js',
        'app/payments/create-pay.js',
        'app/payments/delete-pay.js',
        'app/payments/search-pay.js'
    ]
};

// Load a group of modules in parallel, then call callback when all are ready
function loadModuleGroup(group, callback){
    if(!moduleGroups[group]){ if(callback) _runAfterReady(callback); return; }
    var scripts = moduleGroups[group].filter(function(s){ return !_loadedScripts[s]; });
    if(scripts.length === 0){ if(callback) _runAfterReady(callback); return; }
    var pending = scripts.length;
    scripts.forEach(function(src){
        loadModule(src, function(){
            if(--pending === 0 && callback) _runAfterReady(callback);
        });
    });
}

$(document).ready(function(){
    var navHandler = function(e){
        if($(this).hasClass('read-member-button')){
            e.preventDefault();
            loadModuleGroup('members', function(){ if(typeof showMembersFirstPage === 'function') showMembersFirstPage(); });
        } else if($(this).hasClass('create-member-button')){
            e.preventDefault();
            loadModuleGroup('members', function(){ if(typeof showCreateMemberPage === 'function') showCreateMemberPage(); });
        } else if($(this).hasClass('read-plan-button')){
            e.preventDefault();
            loadModuleGroup('plans', function(){ if(typeof showPlansFirstPage === 'function') showPlansFirstPage(); });
        } else if($(this).hasClass('create-plan-button')){
            e.preventDefault();
            loadModuleGroup('plans', function(){ if(typeof showCreatePlanPage === 'function') showCreatePlanPage(); });
        } else if($(this).hasClass('read-att-button')){
            e.preventDefault();
            loadModuleGroup('attendance', function(){ if(typeof showAttFirstPage === 'function') showAttFirstPage(); });
        } else if($(this).hasClass('create-att-button')){
            e.preventDefault();
            loadModuleGroup('attendance', function(){ if(typeof showCreateAttPage === 'function') showCreateAttPage(); });
        } else if($(this).hasClass('read-pay-button')){
            e.preventDefault();
            loadModuleGroup('payments', function(){ if(typeof showPayFirstPage === 'function') showPayFirstPage(); });
        } else if($(this).hasClass('create-pay-button')){
            e.preventDefault();
            loadModuleGroup('payments', function(){ if(typeof showCreatePayPage === 'function') showCreatePayPage(); });
        }
    };

    $(document).on('click', '.read-member-button, .create-member-button, .read-plan-button, .create-plan-button, .read-att-button, .create-att-button, .read-pay-button, .create-pay-button', navHandler);
});

//GET SYSTEM DATE - 
function getAldo(){
    var date = new Date();
    var day = ("0" + date.getDate()).slice(-2);
    var month = ("0" + (date.getMonth() + 1)).slice(-2);
    var strDate = date.getFullYear() + "-" + month + "-" + day;
    return strDate;
}

//GET SYSTEM TIME - 
function getOras(){
    var date = new Date();
    var hours = ("0" + date.getHours()).slice(-2);
    var minutes = ("0" + date.getMinutes()).slice(-2);
    var seconds = ("0" + date.getSeconds()).slice(-2);
    return hours + ':' + minutes + ':' + seconds;
}