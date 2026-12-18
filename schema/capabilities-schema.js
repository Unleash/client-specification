const Joi = require('joi');

const capabilitiesSchema = Joi.object().keys({
    capabilities: Joi.array()
        .items(
            Joi.object().keys({
                name: Joi.string().required(),
                status: Joi.string().valid('experimental'),
                since: Joi.string()
                    .pattern(/^\d+\.\d+\.\d+$/)
                    .when('status', {
                        is: 'experimental',
                        then: Joi.forbidden(),
                        otherwise: Joi.required(),
                    }),
            })
        )
        .unique('name')
        .required(),
});

module.exports = capabilitiesSchema;
