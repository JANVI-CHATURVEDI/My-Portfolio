'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import GlassFolder, { type ArtPreset, type FolderFile } from '../ui/glass-folder-cards';
import { useTheme } from '../ThemeProvider';
import { selectedProjects } from '../../data/portfolio';

const ARTS: ArtPreset[] = ['aurora', 'ember', 'dusk', 'glacier', 'verdant'];

const FILES: FolderFile[] = selectedProjects.slice(0, 4).map((project, index) => ({
  name: project.title,
  meta: project.tech.slice(0, 2).join(' · ') || 'project',
  art: ARTS[index % ARTS.length],
}));

export default function CuteNavFolder() {
  const router = useRouter();
  const { theme } = useTheme();
  const [hovered, setHovered] = useState(false);
  const open = () => router.push('/projects');

  return (
    <span
      className="ct-nav-folder"
      data-puff-control="projects-nav"
      data-label="projects"
      onClick={open}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <GlassFolder
        label="projects"
        tone={theme === 'dark' ? 'dark' : 'light'}
        art="ember"
        seed={3}
        width={42}
        action="none"
        appear={false}
        open={hovered}
        files={FILES}
      />
    </span>
  );
}
