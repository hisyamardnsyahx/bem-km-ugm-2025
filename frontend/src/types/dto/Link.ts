export interface LinkGet {
  id: string;
  icon: string;
  title: string;
  description: string;
  url: string;
  createdAt: string;
  updatedAt: string;
  linkTypeId: string;
  departmentId: string;
  LinkType: {
    id: string;
    name: string;
  };
  Department: {
    id: string;
    name: string;
    createdAt: string;
    updatedAt: string;
    unitId: string;
  };
}

export interface LinkPost {
  icon?: string;
  title: string;
  description: string;
  url: string;
  LinkType: string;
}

export interface LinkPostResponse {
    id: string;
    icon: string;
    title: string;
    description: string;
    url: string;
    createdAt: string;
    updatedAt: string;
    linkTypeId: string;
    departmentId: string;
}

export interface LinkPatch {
  icon?: string;
  title?: string;
  description?: string;
  url?: string;
  LinkType?: string;
}

export interface LinkPatchResponse {
    id: string;
    icon: string;
    title: string;
    description: string;
    url: string;
    createdAt: string;
    updatedAt: string;
    linkTypeId: string;
    departmentId: string;
}

export interface LinkDeleteResponse {
    status: string;
    message: string;
} 