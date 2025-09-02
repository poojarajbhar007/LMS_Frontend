export interface Designation {
  designation_id: number;
  designation_name: string;
  hierarchy_level: number;
  created_at: string;
  updated_at: string;
}

export interface DesignationResponse {
  success: boolean;
  message: string;
  data: Designation[];
  count: number;
}