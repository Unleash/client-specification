const Joi = require('joi');

const capabilitiesSchema = Joi.object().keys({
    capabilities: Joi.array()
        .items(
            Joi.object().keys({
                name: Joi.string().required(),
                since: Joi.string()
                    .pattern(/^\d+\.\d+\.\d+$/)
                    .required(),
            })
        )
        .unique('name')
        .required(),
});

module.exports = capabilitiesSchema;
