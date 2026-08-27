'use client';

import { useEffect, useState } from 'react';
import { PageHeader, PrimaryButton, Toolbar, StatStrip, DataTable, Badge, SampleNote } from '@/components/module-ui';

interface Animal {
  id: string;
  tag: string;
  speciesProfileId: string;
  breed?: string;
  sex?: string;
  weight?: number;
  healthStatus: string;
  group?: string;
  createdAt: string;
}

export default function AnimalsPage() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    healthy: 0,
    underTreatment: 0,
    other: 0,
  });

  useEffect(() => {
    fetchAnimals();
  }, []);

  const fetchAnimals = async () => {
    try {
      const response = await fetch('/api/animals');
      if (response.ok) {
        const data = await response.json();
        setAnimals(data);
        calculateStats(data);
      }
    } catch (err) {
      console.error('Failed to fetch animals:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (animalList: Animal[]) => {
    const healthy = animalList.filter(a => a.healthStatus === 'HEALTHY').length;
    const underTreatment = animalList.filter(a => a.healthStatus === 'Under treatment').length;
    setStats({
      total: animalList.length,
      healthy,
      underTreatment,
      other: animalList.length - healthy - underTreatment,
    });
  };

  const handleAnimalCreated = async () => {
    await fetchAnimals();
  };

  const rows = animals.map(a => {
    const statusColor = a.healthStatus === 'HEALTHY' ? 'green' :
                       a.healthStatus === 'SICK' ? 'red' : 'amber';
    return [
      a.tag,
      a.speciesProfileId,
      a.breed || '—',
      a.group || '—',
      a.weight ? `${a.weight} kg` : '—',
      '—',
      <Badge key={a.id} tone={statusColor}>{a.healthStatus}</Badge>,
    ];
  });

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Livestock"
        title="Animal registry"
        subtitle="Every animal, identity to timeline — across all species."
        action={<PrimaryButton formKey="animals" onSuccess={handleAnimalCreated}>Register animal</PrimaryButton>}
      />
      <StatStrip
        items={[
          { label: 'Total animals', value: String(stats.total) },
          { label: 'Healthy', value: String(stats.healthy) },
          { label: 'Under treatment', value: String(stats.underTreatment) },
          { label: 'Other', value: String(stats.other) },
        ]}
      />
      <Toolbar placeholder="Search by tag, breed, group…" />
      {loading ? (
        <div className="py-8 text-center text-gray-500">Loading animals...</div>
      ) : animals.length === 0 ? (
        <div className="py-8 text-center text-gray-500">No animals registered yet. Click "Register animal" to add one.</div>
      ) : (
        <DataTable
          columns={['Tag / RFID', 'Species', 'Breed', 'Group', 'Weight', 'Age', 'Status']}
          rows={rows}
        />
      )}
      <SampleNote>
        {animals.length > 0
          ? `${animals.length} animal${animals.length !== 1 ? 's' : ''} registered. Phase 1 adds RFID/QR identity, pedigree, weight history, photos, GPS.`
          : 'Register your first animal to get started.'}
      </SampleNote>
    </div>
  );
}
