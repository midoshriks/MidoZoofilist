/* global $, bootstrap */

$(function () {
    var table = $("#PspAccountsTable").DataTable({
        processing: true,
        serverSide: true,
        responsive: true,
        lengthChange: true,
        autoWidth: false,
        pageLength: 10,
        searching: true,
        ordering: true,
        ajax: {
            url: "/admin/psp/list",
            type: "GET",
            data: function (d) {
                d.country = $("#country").val();
                d.fromDate = $("#fromDate").val();
                d.toDate = $("#toDate").val();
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
                className: "project-state",
                render: function (data, type, row) {
                    var imageHtml = "";

                    if (row.mainImage) {
                        imageHtml =
                            '<div class="col-md-12">' +
                                '<a href="' + row.mainImage + '" target="_blank">' +
                                    '<img src="' + row.mainImage + '" alt="Avatar" class="table-avatar" style="width:50px; height:50px; object-fit:cover; border-radius:5px;">' +
                                '</a>' +
                            '</div>';
                    }

                    return imageHtml +
                        '<div>' + (row.fullName || "-") + '</div>' +
                        '<small class="text-muted">ID: ' + (row.id || "-") + '</small><br>' +
                        '<small><i class="fas fa-star" style="color: #EE7115; font-size: 16px;"></i> ' +
                        (row.overAllRating || 0) + ' (' + (row.overAllRatingCount || 0) + ')</small>';
                }
            },
            {
                data: "contact",
                className: "project-state text-center",
                defaultContent: "-"
            },
            {
                data: "resolvedCountry",
                className: "project-state text-center",
                defaultContent: "-"
            },
            {
                data: "profileCompletionStatus",
                className: "project-state text-center",
                render: function (data) {
                    var badgeClass = data === "Completed Profile" ? "badge-success" : "badge-danger";
                    return '<span class="badge ' + badgeClass + '">' + (data || "-") + '</span>';
                }
            },
            {
                data: "createdAt",
                className: "project-state text-center",
                defaultContent: "-"
            },
            {
                data: "status",
                className: "project-state text-center",
                render: function (data) {
                    var map = {
                        pending: { className: "badge-warning", text: "Pending" },
                        readyToUse: { className: "badge-info", text: "Ready" },
                        completed: { className: "badge-primary", text: "Completed" },
                        active: { className: "badge-success", text: "Active" }
                    };

                    var item = map[data] || {
                        className: "badge-dark",
                        text: data || "N/A"
                    };

                    return '<span class="badge ' + item.className + '">' + item.text + '</span>';
                }
            },
            {
                data: "quizStatus",
                className: "project-state text-center",
                render: function (data) {
                    var raw = String(data || "").toLowerCase();
                    var item = { className: "badge-dark", text: data || "N/A" };

                    if (["passed", "pass"].indexOf(raw) !== -1) {
                        item = { className: "badge-success", text: "Passed" };
                    } else if (["failed", "fail"].indexOf(raw) !== -1) {
                        item = { className: "badge-danger", text: "Failed" };
                    } else if (["pending"].indexOf(raw) !== -1) {
                        item = { className: "badge-warning", text: "Pending" };
                    } else if (["notstarted", "not_started"].indexOf(raw) !== -1) {
                        item = { className: "badge-secondary", text: "Not Started" };
                    }

                    return '<span class="badge ' + item.className + '">' + item.text + '</span>';
                }
            },
            {
                data: "actions",
                className: "project-actions text-right",
                orderable: false,
                searchable: false,
                defaultContent: ""
            }
        ]
    });

    $("#filterForm").on("submit", function (e) {
        e.preventDefault();
        table.ajax.reload();
    });

    $("#PspAccountsTable").on("click", ".dropdown-toggle", function (e) {
        e.stopPropagation();
        var dropdown = new bootstrap.Dropdown(this);
        dropdown.toggle();
    });
});