import { AppSidebar } from "@/components/app-sidebar";
import { ModeToggle } from "@/components/mode-toggle";
import { ThemeSelector } from "@/components/theme-selector";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@base-ui/react";
import { columns, Payment } from "./columns";
import { DataTable } from "./data-table";

async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "m@example.com",
    },
    {
      id: "a1b2c3d4",
      amount: 72,
      status: "pending",
      email: "user1@example.com",
    },
    {
      id: "e5f6a7b8",
      amount: 450,
      status: "success",
      email: "user2@example.com",
    },
    { id: "c9d0e1f2", amount: 3, status: "failed", email: "user3@example.com" },
    {
      id: "3a4b5c6d",
      amount: 1230,
      status: "pending",
      email: "user4@example.com",
    },
    {
      id: "7e8f9a0b",
      amount: 56,
      status: "success",
      email: "user5@example.com",
    },
    {
      id: "1c2d3e4f",
      amount: 890,
      status: "failed",
      email: "user6@example.com",
    },
    {
      id: "5a6b7c8d",
      amount: 12,
      status: "pending",
      email: "user7@example.com",
    },
    {
      id: "9e0f1a2b",
      amount: 345,
      status: "success",
      email: "user8@example.com",
    },
    {
      id: "3c4d5e6f",
      amount: 2000,
      status: "failed",
      email: "user9@example.com",
    },
    {
      id: "7a8b9c0d",
      amount: 87,
      status: "pending",
      email: "user10@example.com",
    },
    {
      id: "1e2f3a4b",
      amount: 654,
      status: "success",
      email: "user11@example.com",
    },
    {
      id: "5c6d7e8f",
      amount: 321,
      status: "failed",
      email: "user12@example.com",
    },
    {
      id: "9a0b1c2d",
      amount: 9,
      status: "pending",
      email: "user13@example.com",
    },
    {
      id: "3e4f5a6b",
      amount: 1777,
      status: "success",
      email: "user14@example.com",
    },
    {
      id: "7c8d9e0f",
      amount: 43,
      status: "failed",
      email: "user15@example.com",
    },
    {
      id: "1a2b3c4d",
      amount: 510,
      status: "pending",
      email: "user16@example.com",
    },
    {
      id: "5e6f7a8b",
      amount: 998,
      status: "success",
      email: "user17@example.com",
    },
    {
      id: "9c0d1e2f",
      amount: 23,
      status: "failed",
      email: "user18@example.com",
    },
    {
      id: "3a4b5c6d",
      amount: 1450,
      status: "pending",
      email: "user19@example.com",
    },
    {
      id: "7e8f9a0b",
      amount: 78,
      status: "success",
      email: "user20@example.com",
    },
    {
      id: "1c2d3e4f",
      amount: 890,
      status: "failed",
      email: "user21@example.com",
    },
    {
      id: "5a6b7c8d",
      amount: 12,
      status: "pending",
      email: "user22@example.com",
    },
    {
      id: "9e0f1a2b",
      amount: 345,
      status: "success",
      email: "user23@example.com",
    },
    {
      id: "3c4d5e6f",
      amount: 2000,
      status: "failed",
      email: "user24@example.com",
    },
    {
      id: "7a8b9c0d",
      amount: 87,
      status: "pending",
      email: "user25@example.com",
    },
    {
      id: "1e2f3a4b",
      amount: 654,
      status: "success",
      email: "user26@example.com",
    },
    {
      id: "5c6d7e8f",
      amount: 321,
      status: "failed",
      email: "user27@example.com",
    },
    {
      id: "9a0b1c2d",
      amount: 9,
      status: "pending",
      email: "user28@example.com",
    },
    {
      id: "3e4f5a6b",
      amount: 1777,
      status: "success",
      email: "user29@example.com",
    },
    {
      id: "7c8d9e0f",
      amount: 43,
      status: "failed",
      email: "user30@example.com",
    },
    {
      id: "1a2b3c4d",
      amount: 510,
      status: "pending",
      email: "user31@example.com",
    },
    {
      id: "5e6f7a8b",
      amount: 998,
      status: "success",
      email: "user32@example.com",
    },
    {
      id: "9c0d1e2f",
      amount: 23,
      status: "failed",
      email: "user33@example.com",
    },
    {
      id: "3a4b5c6d",
      amount: 1450,
      status: "pending",
      email: "user34@example.com",
    },
    {
      id: "7e8f9a0b",
      amount: 78,
      status: "success",
      email: "user35@example.com",
    },
    {
      id: "1c2d3e4f",
      amount: 890,
      status: "failed",
      email: "user36@example.com",
    },
    {
      id: "5a6b7c8d",
      amount: 12,
      status: "pending",
      email: "user37@example.com",
    },
    {
      id: "9e0f1a2b",
      amount: 345,
      status: "success",
      email: "user38@example.com",
    },
    {
      id: "3c4d5e6f",
      amount: 2000,
      status: "failed",
      email: "user39@example.com",
    },
    {
      id: "7a8b9c0d",
      amount: 87,
      status: "pending",
      email: "user40@example.com",
    },
    {
      id: "1e2f3a4b",
      amount: 654,
      status: "success",
      email: "user41@example.com",
    },
    {
      id: "5c6d7e8f",
      amount: 321,
      status: "failed",
      email: "user42@example.com",
    },
    {
      id: "9a0b1c2d",
      amount: 9,
      status: "pending",
      email: "user43@example.com",
    },
    {
      id: "3e4f5a6b",
      amount: 1777,
      status: "success",
      email: "user44@example.com",
    },
    {
      id: "7c8d9e0f",
      amount: 43,
      status: "failed",
      email: "user45@example.com",
    },
    {
      id: "1a2b3c4d",
      amount: 510,
      status: "pending",
      email: "user46@example.com",
    },
    {
      id: "5e6f7a8b",
      amount: 998,
      status: "success",
      email: "user47@example.com",
    },
    {
      id: "9c0d1e2f",
      amount: 23,
      status: "failed",
      email: "user48@example.com",
    },
    {
      id: "3a4b5c6d",
      amount: 1450,
      status: "pending",
      email: "user49@example.com",
    },
    {
      id: "7e8f9a0b",
      amount: 78,
      status: "success",
      email: "user50@example.com",
    },
    {
      id: "1c2d3e4f",
      amount: 890,
      status: "failed",
      email: "user51@example.com",
    },
    {
      id: "5a6b7c8d",
      amount: 12,
      status: "pending",
      email: "user52@example.com",
    },
    {
      id: "9e0f1a2b",
      amount: 345,
      status: "success",
      email: "user53@example.com",
    },
    {
      id: "3c4d5e6f",
      amount: 2000,
      status: "failed",
      email: "user54@example.com",
    },
    {
      id: "7a8b9c0d",
      amount: 87,
      status: "pending",
      email: "user55@example.com",
    },
    {
      id: "1e2f3a4b",
      amount: 654,
      status: "success",
      email: "user56@example.com",
    },
    {
      id: "5c6d7e8f",
      amount: 321,
      status: "failed",
      email: "user57@example.com",
    },
    {
      id: "9a0b1c2d",
      amount: 9,
      status: "pending",
      email: "user58@example.com",
    },
    {
      id: "3e4f5a6b",
      amount: 1777,
      status: "success",
      email: "user59@example.com",
    },
    {
      id: "7c8d9e0f",
      amount: 43,
      status: "failed",
      email: "user60@example.com",
    },
    {
      id: "1a2b3c4d",
      amount: 510,
      status: "pending",
      email: "user61@example.com",
    },
    {
      id: "5e6f7a8b",
      amount: 998,
      status: "success",
      email: "user62@example.com",
    },
    {
      id: "9c0d1e2f",
      amount: 23,
      status: "failed",
      email: "user63@example.com",
    },
    {
      id: "3a4b5c6d",
      amount: 1450,
      status: "pending",
      email: "user64@example.com",
    },
    {
      id: "7e8f9a0b",
      amount: 78,
      status: "success",
      email: "user65@example.com",
    },
    {
      id: "1c2d3e4f",
      amount: 890,
      status: "failed",
      email: "user66@example.com",
    },
    {
      id: "5a6b7c8d",
      amount: 12,
      status: "pending",
      email: "user67@example.com",
    },
    {
      id: "9e0f1a2b",
      amount: 345,
      status: "success",
      email: "user68@example.com",
    },
    {
      id: "3c4d5e6f",
      amount: 2000,
      status: "failed",
      email: "user69@example.com",
    },
    {
      id: "7a8b9c0d",
      amount: 87,
      status: "pending",
      email: "user70@example.com",
    },
    {
      id: "1e2f3a4b",
      amount: 654,
      status: "success",
      email: "user71@example.com",
    },
    {
      id: "5c6d7e8f",
      amount: 321,
      status: "failed",
      email: "user72@example.com",
    },
    {
      id: "9a0b1c2d",
      amount: 9,
      status: "pending",
      email: "user73@example.com",
    },
    {
      id: "3e4f5a6b",
      amount: 1777,
      status: "success",
      email: "user74@example.com",
    },
    {
      id: "7c8d9e0f",
      amount: 43,
      status: "failed",
      email: "user75@example.com",
    },
    {
      id: "1a2b3c4d",
      amount: 510,
      status: "pending",
      email: "user76@example.com",
    },
    {
      id: "5e6f7a8b",
      amount: 998,
      status: "success",
      email: "user77@example.com",
    },
    {
      id: "9c0d1e2f",
      amount: 23,
      status: "failed",
      email: "user78@example.com",
    },
    {
      id: "3a4b5c6d",
      amount: 1450,
      status: "pending",
      email: "user79@example.com",
    },
    {
      id: "7e8f9a0b",
      amount: 78,
      status: "success",
      email: "user80@example.com",
    },
    {
      id: "1c2d3e4f",
      amount: 890,
      status: "failed",
      email: "user81@example.com",
    },
    {
      id: "5a6b7c8d",
      amount: 12,
      status: "pending",
      email: "user82@example.com",
    },
    {
      id: "9e0f1a2b",
      amount: 345,
      status: "success",
      email: "user83@example.com",
    },
    {
      id: "3c4d5e6f",
      amount: 2000,
      status: "failed",
      email: "user84@example.com",
    },
    {
      id: "7a8b9c0d",
      amount: 87,
      status: "pending",
      email: "user85@example.com",
    },
    {
      id: "1e2f3a4b",
      amount: 654,
      status: "success",
      email: "user86@example.com",
    },
    {
      id: "5c6d7e8f",
      amount: 321,
      status: "failed",
      email: "user87@example.com",
    },
    {
      id: "9a0b1c2d",
      amount: 9,
      status: "pending",
      email: "user88@example.com",
    },
    {
      id: "3e4f5a6b",
      amount: 1777,
      status: "success",
      email: "user89@example.com",
    },
    {
      id: "7c8d9e0f",
      amount: 43,
      status: "failed",
      email: "user90@example.com",
    },
    {
      id: "1a2b3c4d",
      amount: 510,
      status: "pending",
      email: "user91@example.com",
    },
    {
      id: "5e6f7a8b",
      amount: 998,
      status: "success",
      email: "user92@example.com",
    },
    {
      id: "9c0d1e2f",
      amount: 23,
      status: "failed",
      email: "user93@example.com",
    },
    {
      id: "3a4b5c6d",
      amount: 1450,
      status: "pending",
      email: "user94@example.com",
    },
    {
      id: "7e8f9a0b",
      amount: 78,
      status: "success",
      email: "user95@example.com",
    },
    {
      id: "1c2d3e4f",
      amount: 890,
      status: "failed",
      email: "user96@example.com",
    },
    {
      id: "5a6b7c8d",
      amount: 12,
      status: "pending",
      email: "user97@example.com",
    },
    {
      id: "9e0f1a2b",
      amount: 345,
      status: "success",
      email: "user98@example.com",
    },
    {
      id: "3c4d5e6f",
      amount: 2000,
      status: "failed",
      email: "user99@example.com",
    },
    {
      id: "7a8b9c0d",
      amount: 87,
      status: "pending",
      email: "user100@example.com",
    },
  ];
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 pt-0">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-vertical:h-4 data-vertical:self-auto"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">
                    Build Your Application
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <div className="ml-auto flex items-center gap-2 p-4">
            <ModeToggle />
            <ThemeSelector />
          </div>
        </header>
        <div className="container mx-auto">
          <DataTable columns={columns} data={data} />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
