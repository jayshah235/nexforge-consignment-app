/**
 * Generates a unique consignment ID in the format: CNS-<timestamp>-<random_number>
 */
export function generateConsignmentId(): string {
  const timestamp = Date.now();
  const randomNumber = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `CNS-${timestamp}-${randomNumber}`;
}

