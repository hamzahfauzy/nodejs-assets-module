export default {
    assets: {
        label: "Assets",
        icon: "box",
        permissions: ["assets.list",'asset_movements.list'],
        activeState:['/assets/lists','/assets/movements'],
        children: {
            list: {
                label: 'Lists',
                route: '/assets/lists',
                permission: "assets.list",
                activeState:['/assets/lists'],
            },
            movements: {
                label: 'Movements',
                route: '/assets/movements',
                permission: "asset_movements.list",
                activeState:['/assets/movements'],
            },
        }
    },
}