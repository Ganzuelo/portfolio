import { ink } from '../data/doodles.js';

export function GET() {
  return Response.json(Object.fromEntries(
    Object.entries(ink).map(([key, paths]) => [key, paths.map(path => path.frames)])
  ));
}
