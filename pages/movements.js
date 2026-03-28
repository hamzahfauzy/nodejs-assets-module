const appUrl = process.env.APP_URL
export default {
    title: "Asset Movements",
    path: "assets/movements",
    permission: "asset_movements.list",

    content: {
        type: "crud",
        value: {

            endpoint: "/table/asset_movements",

            create: {
                label: "Create",
                icon: "plus",
                permission: "asset_movements.create",
                title: "Create Movement",
                modalClass: "modal-md",

                fields: [
                    { 
                        name: "asset_id", label: "Asset", type: "select2",
                        dropdownParent: '#create-modal',
                        ajax: {
                            useBearer: true,
                            term: 'search',
                            response: {id: 'id', text: 'name'},
                            initList: {
                                url: '/table/assets',
                                key: 'asset_id',
                                response: {id: 'id', text: 'name'},
                            },
                            url: appUrl + '/table/assets',
                        },
                        defaultValue: 'asset_id',
                        defaultFrom: 'queryParam'
                    },
                    { name: "to_ref_id", label: "Target ID", type: "text", className: 'col-md-6' },
                    { name: "to_ref_name", label: "Target Name", type: "text", className: 'col-md-6' },
                    { name: "from_ref_id", label: "From ID", type: "text", className: 'col-md-6' },
                    { name: "from_ref_name", label: "From Name", type: "text", className: 'col-md-6' },
                    { name: "description", label: "Description", type: "textArea" },
                ]
            },

            actions: [
                {
                    label: "Delete",
                    type: "delete",
                    icon: "trash",
                    class: "text-danger",
                    permission: "asset_movements.delete"
                }
            ],

            columns: [
                { key: "asset_name", label: "Asset", sortable: true, searchable: true },
                { key: "to_ref_id", label: "Target ID", sortable: true, searchable: true },
                { key: "to_ref_name", label: "Target Name", sortable: true, searchable: true },
                { key: "from_ref_id", label: "From ID", sortable: true, searchable: true },
                { key: "from_ref_name", label: "From Name", sortable: true, searchable: true },
                { key: "created_at", label: "Created At", sortable: true, type: "date" },
                { key: "updated_at", label: "Updated At", sortable: true, type: "date" }
            ]

        }
    }
}