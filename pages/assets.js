const appUrl = process.env.APP_URL
export default {
    title: "Assets",
    path: "assets/lists",
    permission: "assets.list",

    content: {
        type: "crud",
        value: {

            endpoint: "/table/assets",

            create: {
                label: "Create",
                icon: "plus",
                permission: "assets.create",
                title: "Create Asset",
                modalClass: "modal-lg",

                fields: [
                    { 
                        name: "organization_id", label: "Organization", type: "select2",
                        dropdownParent: '#create-modal',
                        ajax: {
                            useBearer: true,
                            term: 'search',
                            response: {id: 'id', text: 'name'},
                            url: appUrl + '/table/organizations',
                        }
                    },
                    { name: "code", label: "Code", type: "text", className: 'col-md-6' },
                    { name: "name", label: "Name", type: "text", className: 'col-md-6' },
                    { name: "description", label: "Description", type: "textArea" },
                    { name: "status", label: "Status", type: "select", className: 'col-md-6', defaultValue: 'active', options: [
                        { label: "Active", value: "active" },
                        { label: "Inactive", value: "inactive" },
                    ]},
                    { name: "ownership_type", label: "Ownership Type", className: 'col-md-6', type: "select", defaultValue: 'owned', options: [
                        { label: "Owned", value: "owned" },
                        { label: "External", value: "external" }
                    ]},
                    { name: "latitute", label: "Latitute", type: "text", className: 'col-md-6' },
                    { name: "longitude", label: "Longitude", type: "text", className: 'col-md-6' },
                ]
            },

            actions: [
                {
                    label: 'Movements', icon: 'eye', type: 'link', permission: "asset_movements.list", 
                    to: {path: '/page/asset-movements', query: {filters: {asset_id: 'id'}}}, 
                },
                { 
                    label: 'Detail', type: 'view', icon: 'eye', permission: "assets.single", title: 'Asset Detail',
                    fields: [
                        { name: "code", label: "Code", type: "text", className: 'col-md-6' },
                        { name: "name", label: "Name", type: "text", className: 'col-md-6' },
                        { name: "description", label: "Description", type: "text" },
                        { name: "holder_ref_id", label: "Holder ID", type: "text", className: 'col-md-6' },
                        { name: "holder_ref_name", label: "Holder Name", type: "text", className: 'col-md-6' },
                        { name: "status", label: "Status", type: "status-badge", 
                            badge: {
                                color:{'active': 'success', 'inactive': 'warning', 'deceased': 'secondary', 'archived': 'danger'}, 
                                label:{'active':'Active', 'inactive':'Inactive', 'deceased': 'Deceased', 'archived': 'Archived'}
                            }
                        },
                        { name: "created_at", label: "Created At", type: "date", className: 'col-md-6' },
                        { name: "updated_at", label: "Updated At", type: "date", className: 'col-md-6' },
                    ]
                },
                {
                    label: "Edit",
                    type: "edit",
                    icon: "edit-2",
                    permission: "assets.update",
                    title: "Edit Asset",
                    modalClass: "modal-lg",

                    fields: [
                        { 
                            name: "organization_id", label: "Organization", type: "select2",
                            dropdownParent: '#edit-modal',
                            ajax: {
                                useBearer: true,
                                term: 'search',
                                response: {id: 'id', text: 'label'},
                                initList: {
                                    url: '/table/organizations',
                                    key: 'organization_id',
                                    response: {id: 'id', text: 'name'},
                                },
                                url: appUrl + '/table/organizations',
                                urlParams: [{key: 'id', value: 'id'}]
                            }
                        },
                        { name: "code", label: "Code", type: "text", className: 'col-md-6' },
                        { name: "name", label: "Name", type: "text", className: 'col-md-6' },
                        { name: "description", label: "Description", type: "textArea" },
                        { name: "status", label: "Status", type: "select", className: 'col-md-6', defaultValue: 'active', options: [
                            { label: "Active", value: "active" },
                            { label: "Inactive", value: "inactive" },
                        ]},
                        { name: "ownership_type", label: "Ownership Type", className: 'col-md-6', type: "select", defaultValue: 'owned', options: [
                            { label: "Owned", value: "owned" },
                            { label: "External", value: "external" }
                        ]},
                        { name: "latitute", label: "Latitute", type: "text", className: 'col-md-6' },
                        { name: "longitude", label: "Longitude", type: "text", className: 'col-md-6' },
                    ]
                },

                {
                    label: "Delete",
                    type: "delete",
                    icon: "trash",
                    class: "text-danger",
                    permission: "assets.delete"
                }
            ],

            columns: [
                { key: "organization_name", label: "Organization", sortable: true, searchable: true },
                { key: "code", label: "Code", sortable: true, searchable: true },
                { key: "name", label: "Name", sortable: true, searchable: true },
                { 
                    key: "status", label: "Status", sortable: true, searchable: true,
                    type: "status-badge", 
                    badge: {
                        color:{'active': 'success', 'inactive': 'danger', 'archived': 'warning'}, 
                        label:{'active':'Active', 'inactive':'Inactive', 'archived': 'Archived'}
                    }
                },
                { key: "created_at", label: "Created At", sortable: true, type: "date" },
                { key: "updated_at", label: "Updated At", sortable: true, type: "date" }
            ]

        }
    }
}