import { crudHandlers } from "./adminCrud";
import {
  parseService,
  parseClient,
  parseSupplyCategory,
  parseLicense,
  type ServiceInput,
  type LicenseInput,
  type ClientInput,
  type SupplyCategoryInput,
} from "./adminContent";
import { ServiceModel } from "./models/Service";
import { ClientModel } from "./models/Client";
import { SupplyCategoryModel } from "./models/SupplyCategory";
import { LicenseModel } from "./models/License";

export const serviceHandlers = crudHandlers<ServiceInput>({
  model: ServiceModel,
  parse: parseService,
  paths: ["/", "/services"],
  duplicateMessage: "A service with this code already exists.",
  keepIfBlank: ["code"],
  prepareCreate: async (data, model) => {
    if (data.code) return data;
    const all = (await model.find({}, { code: 1 }).lean()) as { code: string }[];
    const max = all.reduce((m, s) => Math.max(m, Number(/S(\d+)/.exec(s.code)?.[1] ?? 0)), 0);
    return { ...data, code: `S${max + 1}` };
  },
});

export const clientHandlers = crudHandlers<ClientInput>({
  model: ClientModel,
  parse: parseClient,
  paths: ["/", "/clients"],
  duplicateMessage: "A client with this short name already exists.",
});

export const SUPPLY_PATHS = ["/supply-categories", "/services"];

export const supplyCategoryHandlers = crudHandlers<SupplyCategoryInput>({
  model: SupplyCategoryModel,
  parse: parseSupplyCategory,
  paths: SUPPLY_PATHS,
  duplicateMessage: "A supply category with this title already exists.",
});

export const LICENSE_PATHS = ["/licenses"];

export const licenseHandlers = crudHandlers<LicenseInput>({
  model: LicenseModel,
  parse: parseLicense,
  paths: LICENSE_PATHS,
  duplicateMessage: "A licence with this title already exists.",
});
