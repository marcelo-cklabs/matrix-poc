import { NextResponse } from 'next/server';
import { join } from 'path';
import { existsSync, readdirSync } from 'fs';

export async function GET() {
  try {
    const currentDir = process.cwd();
    
    // Paths para verificar
    const pathsToCheck = [
      join(currentDir, 'public', 'matrix.db'),
      join(currentDir, 'matrix.db'),
      join('/home/site/wwwroot', 'public', 'matrix.db'),
      join('/home/site/wwwroot', 'matrix.db'),
    ];

    // Verificar cada path
    const pathsStatus = pathsToCheck.map(path => ({
      path,
      exists: existsSync(path)
    }));

    // Listar arquivos no diretório atual e public
    let currentDirFiles = [];
    let publicDirFiles = [];
    
    try {
      currentDirFiles = readdirSync(currentDir);
    } catch (e) {
      currentDirFiles = [`Error reading current dir: ${e}`];
    }

    try {
      const publicDir = join(currentDir, 'public');
      if (existsSync(publicDir)) {
        publicDirFiles = readdirSync(publicDir);
      } else {
        publicDirFiles = ['Public directory does not exist'];
      }
    } catch (e) {
      publicDirFiles = [`Error reading public dir: ${e}`];
    }

    return NextResponse.json({
      environment: process.env.NODE_ENV,
      currentWorkingDirectory: currentDir,
      pathsChecked: pathsStatus,
      currentDirectoryFiles: currentDirFiles,
      publicDirectoryFiles: publicDirFiles,
      azureSpecific: {
        home: process.env.HOME || 'Not set',
        website_site_name: process.env.WEBSITE_SITE_NAME || 'Not set',
        website_resource_group: process.env.WEBSITE_RESOURCE_GROUP || 'Not set'
      }
    });
  } catch (error) {
    return NextResponse.json({
      error: 'Failed to debug database paths',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
