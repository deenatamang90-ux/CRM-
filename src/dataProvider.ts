import {
  DataProvider,
  RaRecord,
  GetListParams,
  GetListResult,
  GetOneParams,
  GetOneResult,
  CreateParams,
  CreateResult,
  UpdateParams,
  UpdateResult,
  DeleteParams,
  DeleteResult,
  Identifier,
} from 'react-admin';

type ResourceName = 'customers' | 'companies' | 'deals' | 'tasks' | 'notes';

type Database = Record<ResourceName, RaRecord[]>;

let db: Database = {
  customers: [{ id: 1, name: 'John Doe', email: 'john@test.com', status: 'Active' }],
  companies: [{ id: 1, name: 'Acme Corp', industry: 'IT' }],
  deals: [{ id: 1, title: 'CRM Project', stage: 'New', value: 5000 }],
  tasks: [{ id: 1, title: 'Follow up', due: '2025-01-20' }],
  notes: [{ id: 1, content: 'Called customer', author: 'Admin' }],
};

export const dataProvider: DataProvider = {
  // ==================== GET LIST ====================
  getList: async <RecordType extends RaRecord = any>(
    resource: string,
    _params: GetListParams
  ): Promise<GetListResult<RecordType>> => {
    const data = db[resource as ResourceName] as RecordType[];
    return { data, total: data.length };
  },

  // ==================== GET ONE ====================
  getOne: async <RecordType extends RaRecord = any>(
    resource: string,
    params: GetOneParams
  ): Promise<GetOneResult<RecordType>> => {
    const record = db[resource as ResourceName].find(r => r.id === params.id) as RecordType;
    return { data: record };
  },

  // ==================== GET MANY ====================
  getMany: async <RecordType extends RaRecord = any>(
    resource: string,
    params: { ids: Identifier[] }
  ): Promise<{ data: RecordType[] }> => {
    const data = db[resource as ResourceName].filter(r => params.ids.includes(r.id)) as RecordType[];
    return { data };
  },

  // ==================== GET MANY REFERENCE ====================
  getManyReference: async <RecordType extends RaRecord = any>(
    resource: string,
    params: { target: string; id: Identifier }
  ): Promise<GetListResult<RecordType>> => {
    const data = db[resource as ResourceName].filter(r => (r as any)[params.target] === params.id) as RecordType[];
    return { data, total: data.length };
  },

  // ==================== CREATE ====================
  create: async <RecordType extends RaRecord = any>(
    resource: string,
    params: CreateParams<RecordType>
  ): Promise<CreateResult<RecordType>> => {
    const newRecord = { id: Date.now(), ...params.data } as RecordType;
    db[resource as ResourceName].push(newRecord);
    return { data: newRecord };
  },

  // ==================== UPDATE ====================
  update: async <RecordType extends RaRecord = any>(
    resource: string,
    params: UpdateParams<RecordType>
  ): Promise<UpdateResult<RecordType>> => {
    const updated = { id: params.id, ...params.data } as RecordType;
    db[resource as ResourceName] = db[resource as ResourceName].map(r =>
      r.id === params.id ? updated : r
    );
    return { data: updated };
  },

  // ==================== UPDATE MANY ====================
  updateMany: async <RecordType extends RaRecord = any>(
    resource: string,
    params: { ids: Identifier[]; data: Partial<RecordType> }
  ): Promise<{ data: Identifier[] }> => {
    db[resource as ResourceName] = db[resource as ResourceName].map(r =>
      params.ids.includes(r.id) ? { ...r, ...params.data } : r
    );
    return { data: params.ids };
  },

  // ==================== DELETE ====================
  delete: async <RecordType extends RaRecord = any>(
    resource: string,
    params: DeleteParams<RecordType>
  ): Promise<DeleteResult<RecordType>> => {
    db[resource as ResourceName] = db[resource as ResourceName].filter(r => r.id !== params.id);
    return { data: { id: params.id } as RecordType };
  },

  // ==================== DELETE MANY ====================
  deleteMany: async <RecordType extends RaRecord = any>(
    resource: string,
    params: { ids: Identifier[] }
  ): Promise<{ data: Identifier[] }> => {
    db[resource as ResourceName] = db[resource as ResourceName].filter(r => !params.ids.includes(r.id));
    return { data: params.ids };
  },
};
