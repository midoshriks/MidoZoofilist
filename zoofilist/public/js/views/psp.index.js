/* global $, bootstrap */

$(function () {
    var table = $("#PspAccountsTable").DataTable({
        processing: false,
        serverSide: true,
        responsive: true,
        lengthChange: true,
        autoWidth: false,
        pageLength: 10,
        searching: true,
        ordering: false,
        ajax: {
            url: "/admin/psp/list",
            type: "GET",
            data: function (d) {
                d.country = $("#country").val();
                d.fromDate = $("#fromDate").val();
                d.toDate = $("#toDate").val();
                d.isTest = $("#isTest").val();
            }
        },
        columns: [
            {
                data: null,
                orderable: false,
                searchable: false,
                render: function (data, type, row, meta) {
                    return meta.row + meta.settings._iDisplayStart + 1;
                }
            },
            {
                data: null,
                className: "info",
                render: function (data, type, row) {
                    var imageHtml = '<div class="d-flex">';

                    if (row.mainImage) {
                        imageHtml +=
                            '<div class="align-content-around">' +
                            '<a href="' + row.mainImage + '" target="_blank">' +
                            '<img src="' + row.mainImage + '" alt="Avatar" class="table-avatar" style="width:50px; height:50px; object-fit:cover; border-radius:5px;">' +
                            '</a>' +
                            '</div> ';
                    }

                    return imageHtml +
                        '<div class="ml-3">' +
                        '<div>' + (row.fullName || "-") + '</div>' +
                        "<div class='text-muted'>Created: " + (row.createdAt || "-") + "</div>" +
                        '<small><i class="fas fa-star" style="color: ' + (row.ratingAverage >= 1 ? '#FFD700' : '#000') + '; font-size: 16px;"></i> </small>' +
                        '<small><i class="fas fa-star" style="color: ' + (row.ratingAverage >= 2 ? '#FFD700' : '#000') + '; font-size: 16px;"></i> </small>' +
                        '<small><i class="fas fa-star" style="color: ' + (row.ratingAverage >= 3 ? '#FFD700' : '#000') + '; font-size: 16px;"></i> </small>' +
                        '<small><i class="fas fa-star" style="color: ' + (row.ratingAverage >= 4 ? '#FFD700' : '#000') + '; font-size: 16px;"></i> </small>' +
                        '<small><i class="fas fa-star" style="color: ' + (row.ratingAverage >= 5 ? '#FFD700' : '#000') + '; font-size: 16px;"></i> </small>' +
                        '</div>' +
                        '</div>';

                }
            },
            {
                data: null,
                className: "contact-details",
                render: function (data, type, row) {
                    return '<div' + (row.isEmailVerified ? ' class="text-success"' : ' class="text-danger"') + '>Email: ' + (row.email || '-') + '</div>' +

                        '<div ' + (row.isPhoneVerified ? 'class="text-success"' : 'class="text-danger"') + '>Phone: ' + (row.phoneNumber || '-') + '</div>';
                }
            },
            {
                // <div class="progress progress-sm"> 
                //               <div class="progress-bar bg-green" role="progressbar" aria-valuenow="57" aria-valuemin="0" aria-valuemax="100" style="width: 57%">
                //               </div>
                //           </div>
                //           <small>
                //               57% Complete
                //           </small>

                data: null,
                className: "profile-progress text-center",
                render: function (data, type, row) {
                    return '<div class="progress progress-sm" style="height: 20px; border-radius: 50px;">' +
                        '<div class="progress-bar bg-green" role="progressbar" style="width: ' + (row.profileProgress || 0) + '%;" aria-valuenow="' + (row.profileProgress || 0) + '" aria-valuemin="0" aria-valuemax="100">' +
                        (row.profileProgress || 0) + '%' +
                        '</div>' +
                        '</div>' +
                        '<small class="m-1"><span class="badge badge-' + (row.backgroundCheckStatus === 'clear' ? 'success' : 'danger') + '"> Background Check: ' + (row.backgroundCheckStatus || 'N/A') + '</span></small>' +
                        '<small class="m-1"><span class="badge badge-' + (row.preferencesStatus === 'completed' ? 'success' : 'danger') + '"> Preferences: ' + (row.preferencesStatus || 'N/A') + '</span></small>' +
                        '<small class="m-1"><span class="badge badge-' + (row.quizStatus === 'pass' ? 'success' : 'danger') + '"> Quiz: ' + (row.quizStatus || 'N/A') + '</span></small>' +
                        '<small class="m-1"><span class="badge badge-' + (row.setDefaultAddress == 0 ? 'danger' : 'success') + '">Default Address: ' + (row.setDefaultAddress == 0 ? 'Pending' : 'Completed') + '</span></small>' +
                        '<small class="m-1"><span class="badge badge-' + (row.isBasicInfoComplete == 0 ? 'danger' : 'success') + '">Basic Info: ' + (row.isBasicInfoComplete == 0 ? 'Incomplete' : 'Complete') + '</span></small>';
                }
            },
            {
                data: "status",
                className: "psp-info text-center",
                render: function (data, type, row) {

                    return '<span class="badge ' + (row.status === 'pending' ? 'badge-warning' : 'badge-success') + '">' + (row.status || 'N/A') + (row.completeAt != '-' ? ' (' + row.completeAt + ')' : '') + '</span><br>'
                        + '<span class="badge ' + (row.accountStatus === 'active' ? 'badge-success' : 'badge-secondary') + '">' + (row.accountStatus || 'N/A') + '</span>';
                }
            },
            {
                data: "actions",
                className: "psp-info text-right",
                orderable: false,
                searchable: false,
                render: function (data, type, row) {
                    var isTest = row.isTest;
                    var testBtn = '<button class="btn btn-sm ' + (isTest ? 'btn-warning' : 'btn-outline-secondary') + ' toggle-test-btn ml-1" ' +
                        'data-id="' + row.id + '" ' +
                        'data-is-test="' + isTest + '" ' +
                        'style="white-space: nowrap;" ' +
                        'title="' + (isTest ? 'Mark as Real' : 'Mark as Test') + '">' +
                        '<i class="fas fa-code"></i> ' + (isTest ? 'Real' : 'Test') +
                        '</button>';
                    return (data || '') + testBtn;
                }
            }
            // {
            //     data: "actions",
            //     className: "psp-info text-right",
            //     orderable: false,
            //     searchable: false,
            //     defaultContent: ""
            // }
        ]
    });


    table.on("xhr.dt", function (e, settings, json) {
        if (!json) return;

        $("#pspTotalCount").text(json.recordsFiltered || 0);
        $("#pspTotalLabel").text("Filtered PSPs");

        if (json.summary) {
            $("#pspTotalCount").text(json.summary.filtered || 0);
        }
    });

    $("#filterForm").on("submit", function (e) {
        e.preventDefault();
        // console.log('isTest:', $("#isTest").val()); 
        // console.log('fromDate:', $("#fromDate").val());
        table.ajax.reload();
    });

    $("#PspAccountsTable").on("click", ".dropdown-toggle", function (e) {
        e.stopPropagation();
        var dropdown = new bootstrap.Dropdown(this);
        dropdown.toggle();
    });

    // Toggle isTest
    $("#PspAccountsTable").on("click", ".toggle-test-btn", function () {
        var btn = $(this);
        var pspId = btn.data("id");
        var currentIsTest = btn.data("is-test");

        $.confirm({
            title: 'Confirm Action',
            content: currentIsTest
                ? 'Are you sure you want to mark this account as <b>Real</b>?'
                : 'Are you sure you want to mark this account as <b>Test</b>?',
            type: 'blue',
            icon: 'fas fa-code',
            animation: 'scale',
            closeAnimation: 'scale',
            opacity: 0.5,
            buttons: {
                confirm: {
                    text: 'Proceed',
                    keys: ['enter'],
                    btnClass: 'btn-primary',
                    action: function () {
                        $.ajax({
                            url: "/admin/psp/" + pspId + "/toggle/test",
                            type: "PATCH",
                            success: function (res) {
                                if (res.success) {
                                    var isTest = res.isTest;
                                    btn.data("is-test", isTest);
                                    btn.attr("title", isTest ? "Mark as Real" : "Mark as Test");
                                    btn.html('<i class="fas fa-code"></i> ' + (isTest ? 'Real' : 'Test'));
                                    btn.removeClass("btn-warning btn-outline-secondary")
                                        .addClass(isTest ? "btn-warning" : "btn-outline-secondary");
                                    toastr.success(isTest ? "Account marked as Test ✓" : "Account marked as Real ✓");
                                }
                            },
                            error: function () {
                                toastr.error("Something went wrong!");
                            }
                        });
                    }
                },
                cancel: {
                    text: 'Cancel',
                    action: function () {
                        toastr.error("Canceled", "");
                    }
                }
            }
        });
    });
});
