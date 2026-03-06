import { BaseRecord, DataProvider, GetListParams, GetListResponse } from "@refinedev/core";

interface Subject extends BaseRecord {
  id: string;
  courseCode: string;
  name: string;
  department: string;
  description: string;
}

const mockSubjects: Subject[] = [
  {
    id: "1",
    courseCode: "CS101",
    name: "Introduction to Computer Science",
    department: "Computer Science",
    description: "Fundamental concepts of computer science including algorithms, data structures, and programming principles.",
  },
  {
    id: "2",
    courseCode: "MATH201",
    name: "Calculus II",
    department: "Mathematics",
    description: "Advanced calculus topics including integration techniques, differential equations, and series convergence.",
  },
  {
    id: "3",
    courseCode: "PHYS150",
    name: "Physics for Engineers",
    department: "Physics",
    description: "Applied physics covering mechanics, thermodynamics, and wave phenomena with engineering applications.",
  },
];


export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord>(
    params: GetListParams
  ): Promise<GetListResponse<TData>> => {

    const { resource } = params;

    if (resource !== "subjects") {
      return { data: [] as TData[], total: 0 };
    }

    return {
      data: mockSubjects as unknown as TData[],
      total: mockSubjects.length,
    };
  },
  getOne: async()=>{throw new Error('THis function is not present in mock')},
  create: async()=>{throw new Error('THis function is not present in mock')},
  update: async()=>{throw new Error('THis function is not present in mock')},
  deleteOne: async()=>{throw new Error('THis function is not present in mock')},

  getApiUrl:()=> '',
};
