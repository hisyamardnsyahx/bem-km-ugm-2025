export interface OrganizationDepartment {
  id: number;
  name: string;
  color: string;
  path: string;
  imageUrl?: string;
}

export interface OrganizationSection {
  id: number;
  title: string;
  departments: OrganizationDepartment[];
}

export interface OrganizationStructure {
  president: {
    id: number;
    title: string;
  };
  sections: OrganizationSection[];
}
