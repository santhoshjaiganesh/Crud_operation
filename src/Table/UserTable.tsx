import { useEffect, useState } from "react";
import axiosInstance from "../Api/axiosInstance";
import { Button } from "@/components/ui/button";
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
interface User {
  id: number;
  name: string;
  email: string;
  mobile: string;
  role: string;
  dob: string;
  lastCheckIn: string;
}

const UserTable: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [number, setNumber] = useState<string>();
  const [role, setRole] = useState<string>("");
  const [dob, setDob] = useState<string>("");
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get("/users");
        setUsers(response?.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  const remove = async (id: number) => {
    try {
      await axiosInstance.delete(`/users/${id}`);
      setUsers(users.filter((user) => user.id !== id));
    } catch (error) {
      console.error("Error deleting data:", error);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser = {
      name,
      email,
      mobile: number,
      role,
      dob,
      lastCheckIn: new Date().toISOString().split("T")[0],
    };

    axiosInstance
      .post("/users", newUser)
      .then((response) => {
        setUsers([...users, response.data]);
      })
      .catch((error) => {
        console.error("Error adding user:", error);
      });
  };

  return (
    <div className="p-4 container mx-auto">
      <h1 className="text-2xl font-bold mb-4">User List</h1>
      <div className="flex gap-4 mb-4">
        <Input type="text" placeholder="Name" className="w-[400px]" />
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add User</Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-[450px]">
            <form onSubmit={submit}>
              <DialogHeader>
                <DialogTitle>Add New User</DialogTitle>
                <DialogDescription>
                  Fill in the details below to create a new user.
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="mobile">Mobile</Label>
                  <Input
                    id="mobile"
                    name="mobile"
                    placeholder="Enter mobile number"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="role">Role</Label>
                  <Input
                    id="role"
                    name="role"
                    placeholder="Admin / User"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="role">Date Of Birth</Label>
                  <Input
                    type="date"
                    id="role"
                    name="role"
                    placeholder="DD/MM/YYYY"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    required
                  />
                </div>
              </div>

              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button type="submit">Add User</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Table className="table-auto md:table-fixed border border-gray-300 w-full">
        <TableHeader className="bg-gray-100">
          <TableRow>
            <TableHead className="border px-2 py-1">ID</TableHead>
            <TableHead className="border px-2 py-1">Name</TableHead>
            <TableHead className="border px-2 py-1">Email</TableHead>
            <TableHead className="border px-2 py-1">Mobile</TableHead>
            <TableHead className="border px-2 py-1">Role</TableHead>
            <TableHead className="border px-2 py-1">DOB</TableHead>
            <TableHead className="border px-2 py-1">Last Check-In</TableHead>
            <TableHead className="border px-2 py-1">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user, key) => (
            <TableRow key={user.id} className="hover:bg-gray-50">
              <TableCell className="border px-2 py-1">{key + 1}</TableCell>
              <TableCell className="border px-2 py-1">{user.name}</TableCell>
              <TableCell className="border px-2 py-1">{user.email}</TableCell>
              <TableCell className="border px-2 py-1">{user.mobile}</TableCell>
              <TableCell className="border px-2 py-1">{user.role}</TableCell>
              <TableCell className="border px-2 py-1">{user.dob}</TableCell>
              <TableCell className="border px-2 py-1">
                {user.lastCheckIn}
              </TableCell>
              <TableCell className="border px-2 py-1 flex gap-2 w-full items-center justify-center">
                <div className="mt-4">
                  <Button className="bg-blue-500">
                    <FaRegEdit className="text-center" />
                  </Button>
                </div>
                <div className="mt-4 flex items-center justify-center">
                  <Button
                    className="bg-red-500"
                    onClick={() => remove(user.id)}
                  >
                    <MdDeleteOutline className="text-center font-bold text-2xl" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default UserTable;
