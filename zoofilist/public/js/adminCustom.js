function showConfirmDialog(confirmData) {
    $.confirm({
        title: confirmData.title || 'Confirm Action',
        content: confirmData.message || 'Are you sure you want to proceed?',
        type: confirmData.type || 'blue',
        icon: 'fas fa-question-circle',
        buttons: {
            ...(confirmData.type != 'red' ? {
                confirm: {
                    text: 'Yes',
                    btnClass: 'btn-primary',
                    action: function () {
                        if (!confirmData.url) return;

                        if (confirmData.method && confirmData.method.toLowerCase() === 'post') {
                            const form = document.createElement('form');
                            form.method = 'POST';
                            form.action = confirmData.url;

                            // Always append confirm=true
                            const confirmInput = document.createElement('input');
                            confirmInput.type = 'hidden';
                            confirmInput.name = 'confirm';
                            confirmInput.value = 'true';
                            form.appendChild(confirmInput);

                            // Recursively append data
                            const appendData = (prefix, value) => {
                                if (Array.isArray(value)) {
                                    value.forEach((v, i) => {
                                        appendData(`${prefix}[${i}]`, v);
                                    });
                                } else if (typeof value === 'object' && value !== null) {
                                    for (const key in value) {
                                        if (value.hasOwnProperty(key)) {
                                            appendData(`${prefix}[${key}]`, value[key]);
                                        }
                                    }
                                } else {
                                    const input = document.createElement('input');
                                    input.type = 'hidden';
                                    input.name = prefix;
                                    input.value = value;
                                    form.appendChild(input);
                                }
                            };

                            if (confirmData.data) {
                                appendData('', confirmData.data);
                            }

                            document.body.appendChild(form);
                            form.submit();
                        } else {
                            // fallback: GET redirect
                            window.location.href = confirmData.url;
                        }
                    }
                }
            } : {
            }),
            cancel: {
                text: confirmData.type != 'red' ? 'No' : 'Okay',
                btnClass: 'btn-danger'
            }

        }
    });
}

$(function () {
    function apply_busy_filter(dom = 'body') {
        jQuery(dom).addClass('busy');
        jQuery('#loading').show();
    }

    function remove_busy_filter(dom = 'body') {
        jQuery(dom).removeClass('busy');
        jQuery('#loading').hide();
    }


    $('body').on('click', '.ajax-modal-btn', function (e) {
        e.preventDefault();
        console.log('mo2men');

        apply_busy_filter();

        var url = $(this).data('link');

        if (url.indexOf('#') == 0) {
            $(url).modal('open');
        } else {
            $.get(url, function (data) {
                remove_busy_filter();
                //Load modal data
                $('#myDynamicModal').modal().html(data);
            })
                .done(function () {
                    $('.modal-body input:text:visible:first').focus();
                })
                .fail(function (response) {
                    if (401 === response.status) {
                        window.location = "{{ route('login') }}";
                    } else {
                        window.location = response.responseJSON && response.responseJSON.backUrl
                            ? response.responseJSON.backUrl
                            : window.location.href;
                    }
                });
        }
    });

    // this my function by mido with chatgpt
    $('body').on('submit', '.ajax-form', function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();

        let form = $(this);

        initFormValidation(form.attr('id'));
        if (!form.valid()) return;

        $.ajax({
            url: form.attr('action'),
            type: form.attr('method'),
            data: form.serialize(),   // فقط هذه
            success: function (response) {
                if (response.confirm) {
                    showConfirmDialog(response);
                    return;
                }
                if (response.redirectUrl) {
                    window.location.href = response.redirectUrl;
                } else {
                    location.reload();
                }
            },
            error: function (xhr) {
                console.error(xhr.responseText);
            }
        });
    });

    // old your function
    // $('body').on('submit', '.ajax-form', function (e) {
    //     e.preventDefault();      // prevent closing modal
    //     e.stopImmediatePropagation(); // ← This stops EVERY other handler

    //     let form = $(this);
    //     let formData = new FormData(this);

    //     initFormValidation(form.attr('id'));
    //     if (!form.valid()) {
    //         return; // stop AJAX if validation fails
    //     }
    //     $.ajax({
    //         url: form.attr('action'),
    //         type: form.attr('method'),
    //         // data: form.serialize(),    // 🔥 FIX: URL encoded, NOT multipart
    //         data: formData, // Add whith Mido by uploade images seccussfily 
    //         processData: false,
    //         contentType: false,
    //         success: function (response) {
    //             if (response.confirm) {
    //                 showConfirmDialog(response);
    //                 return;
    //             } else {
    //                 if (response.redirectUrl) {
    //                     window.location.href = response.redirectUrl;
    //                 } else {
    //                     location.reload(); // Simple page reload
    //                 }
    //             }
    //         },
    //         error: function (xhr) {
    //             console.error(xhr.responseText);
    //         }
    //     });
    // });



    $('body').on('click', '.confirm', function (e) {
        e.preventDefault();

        var form = this.closest("form");
        var url = $(this).attr("href");
        var content = $(this).data("content") || "Are you sure you want to do this?";
        var title = $(this).attr("title") || "Confirmation";
        const type = $(this).data("type") || "red";
        const btnClass = $(this).data("btn-class") || (type == "red" ? "btn-danger" : "btn-success");
        $.confirm({
            title,
            content: content,
            type,
            icon: 'fas fa-question-circle',
            animation: 'scale',
            closeAnimation: 'scale',
            opacity: 0.5,
            buttons: {
                'confirm': {
                    text: 'Proceed',
                    keys: ['enter'],
                    btnClass,
                    action: function () {
                        apply_busy_filter();

                        if (typeof url != 'undefined') {
                            location.href = url;
                        } else if (form != null) {
                            form.submit();
                            toastr.success("Confirmed");
                        }
                        return true;
                    }
                },
                'cancel': {
                    text: 'Cancel',
                    action: function () {
                        toastr.error("Canceled", "");

                    }
                },
            }
        });
    });

    // MS-Status-insuarnce
    $(function () {
        $('#toggle-status-btn').on('click', function (e) {
            e.preventDefault(); // منع إرسال الفورم مباشرة

            var form = $(this).closest('form');
            var select = form.find('#status');
            var currentStatus = select.val(); // الحصول على الحالة الحالية

            // إظهار مربع التأكيد
            $.confirm({
                title: 'Confirmation',
                content: 'Are you sure you want to change the status to ' + (currentStatus === 'verified' ? 'rejected' : 'verified') + '?',
                type: 'blue',
                buttons: {
                    confirm: {
                        text: 'Yes, Update',
                        btnClass: 'btn-primary',
                        action: function () {
                            // تغيير الحالة بين "Verified" و "Rejected"
                            if (currentStatus === 'verified') {
                                select.val('rejected');
                            } else {
                                select.val('verified');
                            }

                            // تحقّق من القيمة الجديدة
                            // alert('Status changed to: ' + select.val());

                            // تقديم الفورم بعد التبديل
                            form.submit(); // إرسال الفورم للتحديث
                        }
                    },
                    cancel: {
                        text: 'Cancel',
                        action: function () {
                            toastr.error("Update canceled.");
                        }
                    }
                }
            });
        });
    });


    // $(function () {
    //     // حدث الضغط على الزر لتبديل الحالة بين "Verified" و "Rejected"
    //     $('#toggle-status-btn').on('click', function (e) {
    //         e.preventDefault();

    //         var select = $('#status');
    //         var currentStatus = select.val();

    //         // تغيير الحالة بين "Verified" و "Rejected"
    //         if (currentStatus === 'verified') {
    //             select.val('rejected');
    //         } else {
    //             select.val('verified');
    //         }

    //         // بعد التغيير، تقديم الفورم للتحديث
    //         $(this).closest('form').submit(); // إرسال الفورم بعد التبديل
    //     });
    // });


    // Image Upload UX (New Banner)
    $('body').on('change', '#fileInput', function () {

        const file = this.files[0];
        const previewBox = $('#previewBox');
        const $loading = $('#loadingIndicator');
        const $backgroundTypeSelect = $('#backgroundTypeSelect');

        previewBox.empty();
        $loading.show();

        if (!file) {
            $loading.hide();
            previewBox.append('<span class="text-muted">No preview available</span>');
            return;
        }

        const fileType = file.type;
        const extension = file.name.split('.').pop().toLowerCase();
        const allowedLottieExtensions = ['json', 'lot', 'lottie'];

        if (!fileType.startsWith('image/') && !allowedLottieExtensions.includes(extension)) {
            $loading.hide();
            previewBox.append('<span class="text-danger">Only images or Lottie files are allowed</span>');
            $('#fileInput').closest('form').find('button[type="submit"]').prop('disabled', true);
            return;
        }

        $('#fileInput').closest('form').find('button[type="submit"]').prop('disabled', false);

        const reader = new FileReader();

        reader.onload = function (e) {
            $loading.hide();

            // Image
            if (fileType.startsWith('image/')) {
                $backgroundTypeSelect.val('image');

                previewBox.append(`
                <img src="${e.target.result}" 
                     class="img-fluid rounded" 
                     style="max-height:300px;">
            `);

                // $('#backgroundFile').val(e.target.result); // Base64 string for images
            }

            // 🎬 JSON / LOT
            else if (extension === 'json' || extension === 'lot') {
                $backgroundTypeSelect.val('lottie');

                try {
                    const animationData = JSON.parse(e.target.result);

                    lottie.loadAnimation({
                        container: previewBox[0],
                        renderer: 'svg',
                        loop: true,
                        autoplay: true,
                        animationData
                    });
                } catch {
                    previewBox.append('<span class="text-danger">Invalid Lottie file</span>');
                }

            }


            else if (extension === 'lottie') {
                $backgroundTypeSelect.val('lottie');
                previewBox.append('<span class="text-success">Lottie file ready to upload</span>');
            }
        };

        if (fileType.startsWith('image/')) reader.readAsDataURL(file);
        else reader.readAsText(file);
    });


    // $('body').on('change', '#fileInput', function () {
    //     console.log('ssssssss');

    //     const file = this.files[0];
    //     const previewBox = $('#previewBox');
    //     const $loading = $('#loadingIndicator');

    //     // إزالة أي معاينة قديمة
    //     previewBox.find('img, lottie-player, span').remove();
    //     $loading.show(); // عرض مؤشر التحميل
    //     console.log(file);

    //     if (!file) {
    //         $loading.hide();
    //         previewBox.append('<span class="text-muted">No preview available</span>');
    //         return;
    //     }

    //     const fileType = file.type;
    //     const reader = new FileReader();

    //     reader.onload = function (e) {
    //         $loading.hide(); // إخفاء المؤشر بعد التحميل
    //             $('#fileInput').closest('form').find('button[type="submit"]').prop('disabled', false);

    //         if (fileType.startsWith('image/')) {
    //             previewBox.append(`<img src="${e.target.result}" class="img-fluid rounded" style="max-height:300px;">`);
    //             $('#backgroundFile').val(e.target.result);
    //         } else if (fileType === 'application/json' || file.name.endsWith('.json') || file.name.endsWith('.lot') || file.name.endsWith('.lottie') ) {
    //             let animationData;
    //             try { animationData = JSON.parse(e.target.result); }
    //             catch (err) {
    //                 previewBox.append('<span class="text-danger">Invalid Lottie file</span>');
    //                 return;
    //             }
    //             lottie.loadAnimation({
    //                 container: previewBox[0],
    //                 renderer: 'svg',
    //                 loop: true,
    //                 autoplay: true,
    //                 animationData: animationData
    //             });
    //             $('#backgroundFile').val(file.name);
    //         } else {
    //             previewBox.append('<span class="text-danger">Unsupported file type</span>');
    //             $('#fileInput').closest('form').find('button[type="submit"]').prop('disabled', true);
    //         }
    //     };

    //     if (fileType.startsWith('image/')) reader.readAsDataURL(file);
    //     else reader.readAsText(file);
    // });
})
