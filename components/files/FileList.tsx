'use client';

import { Alert, AlertDialog, Breadcrumbs, Button, EmptyState, Input, Link, Table, Toast, toast } from '@heroui/react';
import { useEffect, useState } from 'react';
import { UploadButton } from './UploadButton';

type Listing = { folders: string[]; files: { pathname: string; size: number; uploadedAt: string }[] };

const sizeFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' });

function formatSize(bytes: number): string {
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${sizeFormat.format(value)} ${units[unit]}`;
}

async function errorMessage(response: Response): Promise<string> {
  const body = (await response.json().catch(() => null)) as { error?: string } | null;
  return body?.error ?? `Request failed (${response.status})`;
}

async function fetchListing(prefix: string): Promise<Listing | { error: string }> {
  const response = await fetch(`/api/files?prefix=${encodeURIComponent(prefix)}`);
  if (!response.ok) return { error: await errorMessage(response) };
  return (await response.json()) as Listing;
}

function baseName(path: string): string {
  return path.replace(/\/$/, '').split('/').at(-1) ?? path;
}

export function FileList() {
  const [prefix, setPrefix] = useState('');
  const [listing, setListing] = useState<Listing | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [toDelete, setToDelete] = useState<string | null>(null);
  const [newFolder, setNewFolder] = useState('');

  const [version, setVersion] = useState(0);
  const reload = () => setVersion((v) => v + 1);

  useEffect(() => {
    let current = true;
    fetchListing(prefix).then((result) => {
      if (!current) return;
      if ('error' in result) setError(result.error);
      else {
        setError(null);
        setListing(result);
      }
    });
    return () => {
      current = false;
    };
  }, [prefix, version]);

  async function confirmDelete() {
    if (!toDelete) return;
    const pathname = toDelete;
    setToDelete(null);
    const response = await fetch('/api/files', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pathname }),
    });
    if (!response.ok) toast.danger(`Couldn't delete ${baseName(pathname)}`, { description: await errorMessage(response) });
    reload();
  }

  const crumbs = prefix.split('/').filter(Boolean);

  return (
    <div className="flex flex-col gap-5">
      <Toast.Provider placement="bottom end" />

      <UploadButton prefix={prefix} onUploaded={reload}>
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const name = newFolder.trim().replace(/\//g, '');
            if (!name) return;
            setNewFolder('');
            setPrefix(`${prefix}${name}/`);
          }}
        >
          <Input aria-label="New folder name" placeholder="New folder" value={newFolder} onChange={(e) => setNewFolder(e.target.value)} />
          <Button type="submit" variant="secondary">
            Open
          </Button>
        </form>
      </UploadButton>

      <Breadcrumbs onAction={(key) => setPrefix(String(key))}>
        <Breadcrumbs.Item id="">files</Breadcrumbs.Item>
        {crumbs.map((name, i) => (
          <Breadcrumbs.Item key={i} id={`${crumbs.slice(0, i + 1).join('/')}/`}>
            {name}
          </Breadcrumbs.Item>
        ))}
      </Breadcrumbs>

      {error && (
        <Alert status="danger">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>{error}</Alert.Description>
          </Alert.Content>
        </Alert>
      )}

      {listing && (
        <Table>
          <Table.ScrollContainer>
            <Table.Content aria-label="Files">
              <Table.Header>
                <Table.Column isRowHeader>Name</Table.Column>
                <Table.Column>Size</Table.Column>
                <Table.Column>Uploaded</Table.Column>
                <Table.Column>
                  <span className="sr-only">Actions</span>
                </Table.Column>
              </Table.Header>
              <Table.Body renderEmptyState={() => <EmptyState>Empty. Files uploaded here will show up in this folder.</EmptyState>}>
                {listing.folders.map((folder) => (
                  <Table.Row key={folder}>
                    <Table.Cell>
                      <Button size="sm" variant="ghost" onPress={() => setPrefix(folder)}>
                        {baseName(folder)}/
                      </Button>
                    </Table.Cell>
                    <Table.Cell>{null}</Table.Cell>
                    <Table.Cell>{null}</Table.Cell>
                    <Table.Cell>{null}</Table.Cell>
                  </Table.Row>
                ))}
                {listing.files.map((file) => (
                  <Table.Row key={file.pathname}>
                    <Table.Cell>{baseName(file.pathname)}</Table.Cell>
                    <Table.Cell>{formatSize(file.size)}</Table.Cell>
                    <Table.Cell>{dateFormat.format(new Date(file.uploadedAt))}</Table.Cell>
                    <Table.Cell>
                      <div className="flex items-center justify-end gap-3">
                        <Link href={`/api/files/${file.pathname.split('/').map(encodeURIComponent).join('/')}`}>Download</Link>
                        <Button size="sm" variant="danger-soft" onPress={() => setToDelete(file.pathname)}>
                          Delete
                        </Button>
                      </div>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      )}

      <AlertDialog.Backdrop isOpen={toDelete !== null} onOpenChange={(open) => !open && setToDelete(null)}>
        <AlertDialog.Container>
          <AlertDialog.Dialog>
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete {toDelete && baseName(toDelete)}?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>This removes it from the Blob store. It can&apos;t be undone.</p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button variant="danger" onPress={confirmDelete}>
                Delete
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </div>
  );
}
