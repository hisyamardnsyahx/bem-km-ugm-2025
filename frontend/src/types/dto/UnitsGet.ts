export interface Department {
  id: string;
  name: string;
}

export interface UnitGet {
  id: string;
  name: string;
  Department: Department[];
}