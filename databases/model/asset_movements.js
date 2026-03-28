import { getModel } from "#database/database.registry.js";
import { DataTypes } from "#database/database.sequelize.js";

const responseField = {
    id: {},
    asset_name: {
        relation: true,
        searchable: true,
        value: 'asset.name'
    },
    from_ref_id: {},
    from_ref_name: {},
    to_ref_id: {},
    to_ref_name: {},
    asset_id: {},
    description: {},
    created_at: {}
}

export default {

    name: 'asset_movements',

    schema: {

        fields: {

            id: {
                type: DataTypes.BIGINT.UNSIGNED,
                primaryKey: true,
                autoIncrement: true
            },

            from_ref_id: {
                type: DataTypes.BIGINT.UNSIGNED
            },

            from_ref_name: {
                type: DataTypes.STRING(100)
            },
            
            to_ref_id: {
                type: DataTypes.BIGINT.UNSIGNED
            },

            to_ref_name: {
                type: DataTypes.STRING(100)
            },

            asset_id: {
                type: DataTypes.BIGINT.UNSIGNED,
                allowNull: false
            },

            description: {
                type: DataTypes.TEXT
            },

            created_at: {
                type: DataTypes.DATE
            }

        },

        options: {
            tableName: 'asset_movements',
            timestamps: true,
            paranoid: true,
            createdAt: 'created_at',
            updatedAt: false,
            deletedAt: 'deleted_at'
        },

        relations: [
            {
                modelName: 'assets',
                type: 'belongsTo',
                as: 'asset',
                foreignKey: 'asset_id'
            },
        ]
    },

    permissions: [
        'asset_movements.list',
        'asset_movements.create',
        'asset_movements.delete'
    ],

    response: {
        list: responseField,
        single: responseField
    },

    events: {
        afterCreate: async context => {
            const assetModel = getModel('assets')
            await assetModel.update({
                holder_ref_id: context.data.to_ref_id,
                holder_ref_name: context.data.to_ref_name,
            }, {
                where: {id: context.data.asset_id}
            })
        },
        beforeDelete: async context => {
            const assetModel = getModel('assets')
            await assetModel.update({
                holder_ref_id: null,
                holder_ref_name: null,
            }, {
                where: {id: context.payload.asset_id}
            })

            return context
        },
    }

}