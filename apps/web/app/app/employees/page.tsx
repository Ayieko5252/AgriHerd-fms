import { PageHeader, PrimaryButton, Toolbar, StatStrip, DataTable, Badge, SampleNote } from '@/components/module-ui';

const team = [
  ['Grace Wanjiru', 'Farm Manager', 'Present', '22 / 22 days', <Badge key="s" tone="green">Active</Badge>],
  ['Peter Kamau', 'Herdsman', 'Present', '21 / 22 days', <Badge key="s" tone="green">Active</Badge>],
  ['Mary Achieng', 'Poultry attendant', 'On leave', '18 / 22 days', <Badge key="s" tone="amber">Leave</Badge>],
  ['John Mutua', 'Milker', 'Present', '22 / 22 days', <Badge key="s" tone="green">Active</Badge>],
  ['Dr. Otieno', 'Veterinarian', 'Contract', '—', <Badge key="s" tone="blue">External</Badge>],
];

export default function EmployeesPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Platform"
        title="Team & workforce"
        subtitle="Roster, roles, attendance, payroll and task assignment."
        action={<PrimaryButton formKey="employees">Add employee</PrimaryButton>}
      />
      <StatStrip
        items={[
          { label: 'Employees', value: '12' },
          { label: 'Present today', value: '10' },
          { label: 'On leave', value: '1' },
          { label: 'Payroll (month)', value: 'KES 96,000' },
        ]}
      />
      <Toolbar placeholder="Search team…" />
      <DataTable columns={['Name', 'Role', 'Today', 'Attendance', 'Status']} rows={team} />
      <SampleNote>Sample data. Phase 8 adds attendance capture, payroll runs, task boards and training records.</SampleNote>
    </div>
  );
}
