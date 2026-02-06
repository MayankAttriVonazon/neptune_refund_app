const Environments = {
    dev: {
        domain: "dev-psdn-api.neptuneflood.com",
        password: "{{setting.password_dev}}",
    },
    qa: {
        domain: "qa-psdn-api.neptuneflood.com",
        ui: "qa-psdn-ui.neptuneflood.com",
        password: "{{setting.password_qa}}",
    },
    uat: {
        domain: "uat-psdn-api.neptuneflood.com",
        password: "{{setting.password_uat}}",
    },
    prod: {
        domain: "psdn-api.neptuneflood.com",
        password: "{{setting.password_prod}}",
    },
};

export function findEnvironmentFromSubjectLine(subject) {
    const regex = /Created in {?([\w]+)}?/;
    const match = regex.exec(subject);
    if (!match) return "prod";
    const [, env] = match;
    return env;
}

export function getEnvironment(env) {
    return Environments[env];
}
