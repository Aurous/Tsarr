import { createServarrClient } from '../core/client.js';
import type { ServarrClientConfig } from '../core/types.js';
import { client as lidarrClient } from '../generated/lidarr/client.gen.js';
import * as LidarrApi from '../generated/lidarr/index.js';
import type {
  AlbumResource,
  ArtistResource,
  CustomFormatBulkResource,
  CustomFormatResource,
  DownloadClientBulkResource,
  DownloadClientResource,
  HostConfigResource,
  ImportListResource,
  IndexerResource,
  MediaManagementConfigResource,
  MetadataProviderConfigResource,
  NamingConfigResource,
  NotificationResource,
  QualityProfileResource,
  TagResource,
  UiConfigResource,
} from '../generated/lidarr/types.gen.js';

/**
 * Lidarr API client for music management
 *
 * @example
 * ```typescript
 * const lidarr = new LidarrClient({
 *   baseUrl: 'http://localhost:8686',
 *   apiKey: 'your-api-key'
 * });
 *
 * const artists = await lidarr.getArtists();
 * ```
 */
export class LidarrClient {
  private clientConfig: ReturnType<typeof createServarrClient>;

  constructor(config: ServarrClientConfig) {
    this.clientConfig = createServarrClient(config);

    // Configure the raw client for manual endpoints
    lidarrClient.setConfig({
      baseUrl: this.clientConfig.getBaseUrl(),
      headers: this.clientConfig.getHeaders(),
    });
  }

  // System APIs

  async getSystemStatus() {
    return LidarrApi.getApiV1SystemStatus();
  }

  async getFileSystem(path: string, includeFiles: boolean, allowFoldersWithoutTrailingSlashes: boolean) {
    return LidarrApi.getApiV1Filesystem({ query: { path, includeFiles, allowFoldersWithoutTrailingSlashes }});
  }

  async getFileSystemType(path: string) {
    return LidarrApi.getApiV1FilesystemType({ query: { path }});
  }

  async getFileSystemMediaFiles(path: string) {
    return LidarrApi.getApiV1FilesystemMediafiles({ query: { path }});
  }

  async getHealth() {
    return LidarrApi.getApiV1Health();
  }

  async getHistory() {
    /* // TODO: add these
      page?: number;
      pageSize?: number;
      sortKey?: string;
      sortDirection?: SortDirection;
      includeArtist?: boolean;
      includeAlbum?: boolean;
      includeTrack?: boolean;
      eventType?: Array<number>;
      albumId?: number;
      downloadId?: string;
      artistIds?: Array<number>;
      quality?: Array<number>;
    */
    return LidarrApi.getApiV1History();
  }

  async getHistoryFrom() {
    /* // TODO: add these
      date?: string;
      eventType?: EntityHistoryEventType;
      includeArtist?: boolean;
      includeAlbum?: boolean;
      includeTrack?: boolean;
    */
    return LidarrApi.getApiV1HistorySince();
  }

  async getHistoryArtist() {
    /* // TODO: add these
      date?: string;
      eventType?: EntityHistoryEventType;
      includeArtist?: boolean;
      includeAlbum?: boolean;
      includeTrack?: boolean;
    */
    return LidarrApi.getApiV1HistoryArtist();
  }

  async getFailedHistory(id: number) {
    return LidarrApi.postApiV1HistoryFailedById({ path: { id }})
  }

  // Artist APIs

  /**
   * Get all artists in the library
   */
  async getArtists() {
    return LidarrApi.getApiV1Artist();
  }

  async getArtist(id: number) {
    return LidarrApi.getApiV1ArtistById({ path: { id } });
  }

  async addArtist(artist: ArtistResource) {
    return LidarrApi.postApiV1Artist({ body: artist });
  }

  async updateArtist(id: number, artist: ArtistResource) {
    return LidarrApi.putApiV1ArtistById({ path: { id: String(id) }, body: artist });
  }

  // getApiV1Update

  async deleteArtist(id: number) {
    return LidarrApi.deleteApiV1ArtistById({ path: { id } });
  }

  // TODO: fix stubbing with real function
  // async deleteArtistEditor() {
  //   return LidarrApi.deleteApiV1ArtistEditor();
  // }

  // TODO: fix stubbing with real function
  // async updateArtistEditor() {
  //   return LidarrApi.putApiV1ArtistEditor();
  // } 

  // Album APIs
  async getAlbums() {
    return LidarrApi.getApiV1Album();
  }

  async getAlbum(id: number) {
    return LidarrApi.getApiV1AlbumById({ path: { id } });
  }

  // Search APIs

  /**
   * Search for artists using MusicBrainz database
   */
  async searchArtists(term: string) {
    return LidarrApi.getApiV1ArtistLookup({ query: { term } });
  }

  // Command APIs
  async runCommand(command: any) {
    return LidarrApi.postApiV1Command({ body: command });
  }

  async getCommands() {
    return LidarrApi.getApiV1Command();
  }

  async getCommand(id: number) {
    return LidarrApi.getApiV1CommandById({ path: { id }});
  }

  async deleteCommand(id: number) {
    return LidarrApi.deleteApiV1CommandById({ path: { id }});
  }

  // Root folder APIs
  async getRootFolders() {
    return LidarrApi.getApiV1Rootfolder();
  }

  async addRootFolder(path: string) {
    return LidarrApi.postApiV1Rootfolder({
      body: { path },
    });
  }
  
  // deleteApiV1RootfolderById
  // getApiV1RootfolderById
  // putApiV1RootfolderById

  // deleteApiV1RemotepathmappingById
  // getApiV1RemotepathmappingById
  // putApiV1RemotepathmappingById
  // getApiV1Remotepathmapping
  // postApiV1Remotepathmapping

  // Album APIs (enhanced)
  async addAlbum(album: AlbumResource) {
    return LidarrApi.postApiV1Album({ body: album });
  }

  async updateAlbum(id: number, album: AlbumResource) {
    return LidarrApi.putApiV1AlbumById({ path: { id: String(id) }, body: album });
  }

  async updateAlbumsMonitor(ids: [number], monitored: boolean) {
    return LidarrApi.putApiV1AlbumMonitor({ body: { albumIds: ids, monitored }})
  }

  async deleteAlbum(id: number) {
    return LidarrApi.deleteApiV1AlbumById({ path: { id } });
  }

  async searchAlbums(term: string) {
    return LidarrApi.getApiV1AlbumLookup({ query: { term } });
  }

  // getApiV1Search

  // TODO: fix stubbing with real function
  // async updateAlbumStudio(term: string) {
  //   /* body => AlbumStudioResource
  //       artist?: Array<{
  //         id?: number;
  //         monitored?: boolean | null;
  //         albums?: Array<{
  //           id?: number;
  //           title?: string | null;
  //           disambiguation?: string | null;
  //           overview?: string | null;
  //           artistId?: number;
  //           foreignAlbumId?: string | null;
  //           monitored?: boolean;
  //           anyReleaseOk?: boolean;
  //           profileId?: number;
  //           duration?: number;
  //           albumType?: string | null;
  //           secondaryTypes?: Array<string> | null;
  //           readonly mediumCount?: number;
  //           ratings?: Ratings;
  //           releaseDate?: string | null;
  //           releases?: Array<AlbumReleaseResource> | null;
  //           genres?: Array<string> | null;
  //           media?: Array<MediumResource> | null;
  //           artist?: ArtistResource;
  //           images?: Array<MediaCover> | null;
  //           links?: Array<Links> | null;
  //           lastSearchTime?: string | null;
  //           statistics?: AlbumStatisticsResource;
  //           addOptions?: AddAlbumOptions;
  //           remoteCover?: string | null;
  //         }> | null;
  //       }> | null;
  //       monitoringOptions?: {
  //         monitor?: 'all' | 'future' | 'missing' | 'existing' | 'latest' | 'first' | 'none' | 'unknown';
  //         albumsToMonitor?: Array<string> | null;
  //         monitored?: boolean;
  //       };
  //       monitorNewItems?: 'all' | 'none' | 'new';
  //   */
  //   return LidarrApi.postApiV1Albumstudio({ });
  // }

  // Calendar APIs
  async getCalendar(start?: string, end?: string, unmonitored?: boolean) {
    const query: Record<string, any> = {};
    if (start) query.start = start;
    if (end) query.end = end;
    if (unmonitored !== undefined) query.unmonitored = unmonitored;

    return LidarrApi.getApiV1Calendar(Object.keys(query).length > 0 ? { query } : {});
  }

  async getCalendarById(id: number) {
    return LidarrApi.getApiV1CalendarById({ path: { id }});
  }

  async getCalendarFeed(pastDays?: number, futureDays?: number, tags?: string) {
    const query: Record<string, any> = {};
    if (pastDays !== undefined) query.pastDays = pastDays;
    if (futureDays !== undefined) query.futureDays = futureDays;
    if (tags) query.tags = tags;

    return LidarrApi.getFeedV1CalendarLidarrIcs(Object.keys(query).length > 0 ? { query } : {});
  }

  // Quality Profile APIs
  async getQualityProfiles() {
    return LidarrApi.getApiV1Qualityprofile();
  }

  async getQualityProfile(id: number) {
    return LidarrApi.getApiV1QualityprofileById({ path: { id } });
  }

  async addQualityProfile(profile: QualityProfileResource) {
    return LidarrApi.postApiV1Qualityprofile({ body: profile });
  }

  async updateQualityProfile(id: number, profile: QualityProfileResource) {
    return LidarrApi.putApiV1QualityprofileById({ path: { id: String(id) }, body: profile });
  }

  async deleteQualityProfile(id: number) {
    return LidarrApi.deleteApiV1QualityprofileById({ path: { id } });
  }

  async getQualityProfileSchema() {
    return LidarrApi.getApiV1QualityprofileSchema();
  }

  async getQualityDefinitions() {
    return LidarrApi.getApiV1Qualitydefinition();
  }

  async getQualityDefinition(id: number) {
    return LidarrApi.getApiV1QualitydefinitionById({ path: { id }});
  }

  // // TODO: fix body
  // async updateQualityDefinition(id: number) {
  //   return LidarrApi.putApiV1QualitydefinitionById({ path: { id }});
  // }

  // // TODO: fix body
  // async updateQualityDefinitionUpdate(id: number) {
  //   return LidarrApi.putApiV1QualitydefinitionUpdate({ path: { id }});
  // }

  // Queue

  async getQueue() {
    return LidarrApi.getApiV1Queue();
  }

  async deleteQueue(id: number) {
    return LidarrApi.deleteApiV1QueueById({ path: { id }});
  }

  async getQueueDetails() {
    return LidarrApi.getApiV1QueueDetails();
  }

  async getQueueStatus() {
    return LidarrApi.getApiV1QueueStatus();
  }

  // // TODO: fix body
  // async bulkDeleteQueue(ids: Array<number>) {
  //   return LidarrApi.deleteApiV1QueueBulk({ body: { ids }});
  // }

  async createQueueGrab(id: number) {
    return LidarrApi.postApiV1QueueGrabById({ path: { id }})
  }

  // // TODO: fix body
  // async bulkCreateQueueGrab(ids: Array<number>) {
  //   return LidarrApi.postApiV1QueueGrabBulk({ body: { ids }});
  // }


  // Custom Format APIs
  async getCustomFormats() {
    return LidarrApi.getApiV1Customformat();
  }

  async getCustomFormat(id: number) {
    return LidarrApi.getApiV1CustomformatById({ path: { id } });
  }

  async addCustomFormat(format: CustomFormatResource) {
    return LidarrApi.postApiV1Customformat({ body: format });
  }

  async updateCustomFormat(id: number, format: CustomFormatResource) {
    return LidarrApi.putApiV1CustomformatById({ path: { id: String(id) }, body: format });
  }

  async deleteCustomFormat(id: number) {
    return LidarrApi.deleteApiV1CustomformatById({ path: { id } });
  }

  async updateCustomFormatsBulk(formats: CustomFormatBulkResource) {
    return LidarrApi.putApiV1CustomformatBulk({ body: formats });
  }

  async deleteCustomFormatsBulk(ids: number[]) {
    return LidarrApi.deleteApiV1CustomformatBulk({ body: { ids } });
  }

  async getCustomFormatSchema() {
    return LidarrApi.getApiV1CustomformatSchema();
  }

  // Configuration Management APIs

  /**
   * Get host configuration settings
   */
  async getHostConfig() {
    return LidarrApi.getApiV1ConfigHost();
  }

  /**
   * Get host configuration by ID
   */
  async getHostConfigById(id: number) {
    return LidarrApi.getApiV1ConfigHostById({ path: { id } });
  }

  /**
   * Update host configuration
   */
  async updateHostConfig(id: number, config: HostConfigResource) {
    return LidarrApi.putApiV1ConfigHostById({ path: { id: String(id) }, body: config });
  }

  /**
   * Get naming configuration settings
   */
  async getNamingConfig() {
    return LidarrApi.getApiV1ConfigNaming();
  }

  /**
   * Get naming configuration by ID
   */
  async getNamingConfigById(id: number) {
    return LidarrApi.getApiV1ConfigNamingById({ path: { id } });
  }

  /**
   * Update naming configuration
   */
  async updateNamingConfig(id: number, config: NamingConfigResource) {
    return LidarrApi.putApiV1ConfigNamingById({ path: { id: String(id) }, body: config });
  }

  /**
   * Get naming configuration examples
   */
  async getNamingConfigExamples() {
    return LidarrApi.getApiV1ConfigNamingExamples();
  }

  /**
   * Get media management configuration settings
   */
  async getMediaManagementConfig() {
    return LidarrApi.getApiV1ConfigMediamanagement();
  }

  /**
   * Get media management configuration by ID
   */
  async getMediaManagementConfigById(id: number) {
    return LidarrApi.getApiV1ConfigMediamanagementById({ path: { id } });
  }

  /**
   * Update media management configuration
   */
  async updateMediaManagementConfig(id: number, config: MediaManagementConfigResource) {
    return LidarrApi.putApiV1ConfigMediamanagementById({ path: { id: String(id) }, body: config });
  }

  /**
   * Get UI configuration settings
   */
  async getUiConfig() {
    return LidarrApi.getApiV1ConfigUi();
  }

  /**
   * Get UI configuration by ID
   */
  async getUiConfigById(id: number) {
    return LidarrApi.getApiV1ConfigUiById({ path: { id } });
  }

  /**
   * Update UI configuration
   */
  async updateUiConfig(id: number, config: UiConfigResource) {
    return LidarrApi.putApiV1ConfigUiById({ path: { id: String(id) }, body: config });
  }

  async getMetadatas(id: number) {
    return LidarrApi.getApiV1Metadata();
  }

  async getMetadata(id: number) {
    return LidarrApi.getApiV1MetadataById({ path: { id }});
  }

  // // TODO: fix body
  // async createMetadata(id: number) {
  //   return LidarrApi.postApiV1Metadata({ path: { id }});
  // }

  // // TODO: fix body
  // async updateMetadata(id: number) {
  //   return LidarrApi.putApiV1MetadataById()
  // }

  async deleteMetadata(id: number) {
    return LidarrApi.deleteApiV1MetadataById({ path: { id }});
  }

  async getMetadataSchema(id: number) {
    return LidarrApi.getApiV1MetadataSchema();
  }

  // // TODO: fix whole function
  // async getMetadataTest(client: ) {
  //   return LidarrApi.postApiV1MetadataTest({ body: client });
  // }

  // // TODO: fix whole function
  // async getMetadatasTest(client: ) {
  //   return LidarrApi.postApiV1MetadataTestall({ body: client });
  // }

  // // TODO: fix whole function
  // async createMetadatasAction(client: ) {
  //   return LidarrApi.postApiV1MetadataActionByName({ body: client });
  // }

  async getMetadataProfiles() {
    return LidarrApi.getApiV1Metadataprofile();
  }

  async getMetadataProfile(id: number) {
    return LidarrApi.getApiV1MetadataprofileById({ path: { id }});
  }

  // // TODO: fix whole function
  // async createMetadataProfile() {
  //   return LidarrApi.postApiV1Metadataprofile();
  // }

  // // TODO: fix whole function
  // async updateMetadataProfile() {
  //   return LidarrApi.putApiV1MetadataprofileById();
  // }

  async deleteMetadataProfile(id: number) {
    return LidarrApi.deleteApiV1MetadataprofileById({ path: { id }});
  }

  async getMetadataProfileSchema() {
    return LidarrApi.getApiV1MetadataprofileSchema();
  }

  /**
   * Get metadata provider configuration settings
   */
  async getMetadataProviderConfig() {
    return LidarrApi.getApiV1ConfigMetadataprovider();
  }

  /**
   * Get metadata provider configuration by ID
   */
  async getMetadataProviderConfigById(id: number) {
    return LidarrApi.getApiV1ConfigMetadataproviderById({ path: { id } });
  }

  /**
   * Update metadata provider configuration
   */
  async updateMetadataProviderConfig(id: number, config: MetadataProviderConfigResource) {
    return LidarrApi.putApiV1ConfigMetadataproviderById({ path: { id: String(id) }, body: config });
  }

  // System Administration APIs

  /**
   * Restart the Lidarr application
   */
  async restartSystem() {
    return LidarrApi.postApiV1SystemRestart();
  }

  /**
   * Shutdown the Lidarr application
   */
  async shutdownSystem() {
    return LidarrApi.postApiV1SystemShutdown();
  }

  /**
   * Get system backup files
   */
  async getSystemBackups() {
    return LidarrApi.getApiV1SystemBackup();
  }

  /**
   * Delete a system backup by ID
   */
  async deleteSystemBackup(id: number) {
    return LidarrApi.deleteApiV1SystemBackupById({ path: { id } });
  }

  /**
   * Restore system backup by ID
   */
  async restoreSystemBackup(id: number) {
    return LidarrApi.postApiV1SystemBackupRestoreById({ path: { id } });
  }

  /**
   * Upload and restore system backup
   */
  async uploadSystemBackup() {
    return LidarrApi.postApiV1SystemBackupRestoreUpload();
  }

  /**
   * Get system logs
   */
  async getSystemLogs() {
    return LidarrApi.getApiV1Log();
  }

  // getApiV1SystemRoutes
  // getApiV1SystemRoutesDuplicate
  // getApiV1SystemTask
  // getApiV1SystemTaskById
  // getApiV1LogFileUpdate
  // getApiV1LogFileUpdateByFilename

  /**
   * Get log files
   */
  async getLogFiles() {
    return LidarrApi.getApiV1LogFile();
  }

  /**
   * Get specific log file by filename
   */
  async getLogFileByName(filename: string) {
    return LidarrApi.getApiV1LogFileByFilename({ path: { filename } });
  }

  /**
   * Get disk space information
   */
  async getDiskSpace() {
    return LidarrApi.getApiV1Diskspace();
  }

  /**
   * Get version paths
   */
  async getApi() {
    return LidarrApi.getApi();
  }

  /**
   * Get parse
   */
  async getParse() {
    return LidarrApi.getApiV1Parse();
  }

  // Tag Management APIs

  /**
   * Get all tags
   */
  async getTags() {
    return LidarrApi.getApiV1Tag();
  }

  /**
   * Add a new tag
   */
  async addTag(tag: TagResource) {
    return LidarrApi.postApiV1Tag({ body: tag });
  }

  /**
   * Get a specific tag by ID
   */
  async getTag(id: number) {
    return LidarrApi.getApiV1TagById({ path: { id } });
  }

  /**
   * Update an existing tag
   */
  async updateTag(id: number, tag: TagResource) {
    return LidarrApi.putApiV1TagById({ path: { id: String(id) }, body: tag });
  }

  /**
   * Delete a tag
   */
  async deleteTag(id: number) {
    return LidarrApi.deleteApiV1TagById({ path: { id } });
  }

  /**
   * Get detailed tag information
   */
  async getTagDetails() {
    return LidarrApi.getApiV1TagDetail();
  }

  /**
   * Get detailed tag information by ID
   */
  async getTagDetailById(id: number) {
    return LidarrApi.getApiV1TagDetailById({ path: { id } });
  }

  /**
   * getApiV1Autotagging
   */
  async getAutoTaggings(id: number) {
    return LidarrApi.getApiV1Autotagging();
  }

  /**
   * getApiV1AutotaggingById
   */
  async getAutoTagging(id: number) {
    return LidarrApi.getApiV1AutotaggingById({ path: { id }});
  }

  // TODO: update body
  /**
   * postApiV1Autotagging
   */
  // async createAutoTagging(id: number) {
  //   return LidarrApi.postApiV1Autotagging();
  // }

  // TODO: update body
  /**
   * putApiV1AutotaggingById
   */
  // async updateAutoTagging(id: number) {
  //   return LidarrApi.putApiV1AutotaggingById();
  // }

  /**
   * deleteApiV1AutotaggingById
   */
  async deleteAutoTagging(id: number) {
    return LidarrApi.deleteApiV1AutotaggingById({ path: { id }});
  }

  /**
   * getApiV1AutotaggingSchema
   */
  async getAutotaggingSchema(id: number) {
    return LidarrApi.getApiV1AutotaggingSchema();
  }

  // getApiV1Retag

  // Download Client APIs

  /**
   * Get all download clients
   */
  async getDownloadClients() {
    return LidarrApi.getApiV1Downloadclient();
  }

  /**
   * Get a specific download client by ID
   */
  async getDownloadClient(id: number) {
    return LidarrApi.getApiV1DownloadclientById({ path: { id } });
  }

  /**
   * Add a new download client
   */
  async addDownloadClient(client: DownloadClientResource) {
    return LidarrApi.postApiV1Downloadclient({ body: client });
  }

  /**
   * Update an existing download client
   */
  async updateDownloadClient(id: number, client: DownloadClientResource) {
    return LidarrApi.putApiV1DownloadclientById({ path: { id }, body: client });
  }

  /**
   * Delete a download client
   */
  async deleteDownloadClient(id: number) {
    return LidarrApi.deleteApiV1DownloadclientById({ path: { id } });
  }

  /**
   * Bulk update download clients
   */
  async updateDownloadClientsBulk(clients: DownloadClientBulkResource) {
    return LidarrApi.putApiV1DownloadclientBulk({ body: clients });
  }

  /**
   * Bulk delete download clients
   */
  async deleteDownloadClientsBulk(ids: number[]) {
    return LidarrApi.deleteApiV1DownloadclientBulk({ body: { ids } });
  }

  /**
   * Get download client schema for available client types
   */
  async getDownloadClientSchema() {
    return LidarrApi.getApiV1DownloadclientSchema();
  }

  /**
   * Test a download client configuration
   */
  async testDownloadClient(client: DownloadClientResource) {
    return LidarrApi.postApiV1DownloadclientTest({ body: client });
  }

  /**
   * Test all download clients
   */
  async testAllDownloadClients() {
    return LidarrApi.postApiV1DownloadclientTestall();
  }

  // // TODO: whole function needs work
  // /**
  //  * create download client action
  //  */
  // async createDownloadClientsAction() {
  //   return LidarrApi.postApiV1DownloadclientActionByName();
  // }

  /**
   * get config download client
   */
  async getConfigDownloadClients(id: number) {
    return LidarrApi.getApiV1ConfigDownloadclient();
  }

  /**
   * get config download client
   */
  async getConfigDownloadClient(id: number) {
    return LidarrApi.getApiV1ConfigDownloadclientById({ path: { id }});
  }

  // // TODO: fix body
  // /**
  //  * get config download client
  //  */
  // async updateConfigDownloadClient(id: number) {
  //   return LidarrApi.putApiV1ConfigDownloadclientById({ path: { id: String(id) }});
  // }

  // Indexer APIs

  /**
   * Get all indexers
   */
  async getIndexers() {
    return LidarrApi.getApiV1Indexer();
  }

  /**
   * Get a specific indexer by ID
   */
  async getIndexer(id: number) {
    return LidarrApi.getApiV1IndexerById({ path: { id } });
  }

  /**
   * Add a new indexer
   */
  async addIndexer(indexer: IndexerResource) {
    return LidarrApi.postApiV1Indexer({ body: indexer });
  }

  /**
   * Update an existing indexer
   */
  async updateIndexer(id: number, indexer: IndexerResource) {
    return LidarrApi.putApiV1IndexerById({ path: { id }, body: indexer });
  }

  // // TODO: fix whole function
  // /**
  //  * Bulk update existing indexers
  //  */
  // async BulkUpdateIndexer(id: number, indexer: IndexerResource) {
  //   return LidarrApi.putApiV1IndexerBulk({ path: { id }, body: indexer });
  // }

  /**
   * Delete an indexer
   */
  async deleteIndexer(id: number) {
    return LidarrApi.deleteApiV1IndexerById({ path: { id } });
  }

  // // TODO: fix body
  // /**
  //  * bulk delete indexers
  //  */
  // async bulkDeleteIndexer(ids: Array<number>) {
  //   return LidarrApi.deleteApiV1IndexerBulk({ body: { ids } });
  // }

  /**
   * Get indexer schema for available indexer types
   */
  async getIndexerSchema() {
    return LidarrApi.getApiV1IndexerSchema();
  }

  /**
   * Test an indexer configuration
   */
  async testIndexer(indexer: IndexerResource) {
    return LidarrApi.postApiV1IndexerTest({ body: indexer });
  }

  /**
   * Test all indexers
   */
  async testAllIndexers() {
    return LidarrApi.postApiV1IndexerTestall();
  }

  // // TODO: fix whole function
  // /**
  //  * Test all indexers
  //  */
  // async createIndexersAction() {
  //   return LidarrApi.postApiV1IndexerActionByName();
  // }

  /**
   * get all config indexers
   */
  async getConfigIndexers(id: number) {
    return LidarrApi.getApiV1ConfigIndexer();
  }

  /**
   * get config indexer 
   */
  async getConfigIndexer(id: number) {
    return LidarrApi.getApiV1ConfigIndexerById({ path: { id }});
  }

  // // TODO: fix body
  // /**
  //  * update config indexer 
  //  */
  // async updateConfigIndexer(id: number) {
  //   return LidarrApi.putApiV1ConfigIndexerById({ path: { id: String(id) }});
  // }

  async getIndexerFlags() {
    return LidarrApi.getApiV1Indexerflag();
  }

  // Language

  async getLanguages() {
    return LidarrApi.getApiV1Language();
  }

  async getLanguage(id: number) {
    return LidarrApi.getApiV1LanguageById({ path: { id }});
  }

  // Localization

  async getLocalization() {
    return LidarrApi.getApiV1Localization();
  }

  // Import List APIs

  /**
   * Get all import lists
   */
  async getImportLists() {
    return LidarrApi.getApiV1Importlist();
  }

  /**
   * Get a specific import list by ID
   */
  async getImportList(id: number) {
    return LidarrApi.getApiV1ImportlistById({ path: { id } });
  }

  /**
   * Add a new import list
   */
  async addImportList(importList: ImportListResource) {
    return LidarrApi.postApiV1Importlist({ body: importList });
  }

  /**
   * Update an existing import list
   */
  async updateImportList(id: number, importList: ImportListResource) {
    return LidarrApi.putApiV1ImportlistById({ path: { id }, body: importList });
  }

  // // TODO: fix whole function
  // /**
  //  * Bulk update existing import lists
  //  */
  // async bulkUpdateImportLists(ids: Array<number>, importList: ImportListResource) {
  //   return LidarrApi.putApiV1ImportlistBulk({ body: importList });
  // }

  /**
   * Delete an import list
   */
  async deleteImportList(id: number) {
    return LidarrApi.deleteApiV1ImportlistById({ path: { id } });
  }

  /**
   * Bulk delete import lists
   */
  async bulkDeleteImportLists(ids: Array<number>) {
    return LidarrApi.deleteApiV1ImportlistBulk({ body: { ids } });
  }

  /**
   * Get import list schema for available list types
   */
  async getImportListSchema() {
    return LidarrApi.getApiV1ImportlistSchema();
  }

  /**
   * Test an import list configuration
   */
  async testImportList(importList: ImportListResource) {
    return LidarrApi.postApiV1ImportlistTest({ body: importList });
  }

  /**
   * Test all import lists
   */
  async testAllImportLists() {
    return LidarrApi.postApiV1ImportlistTestall();
  }

  // // TODO: fix whole function
  // /**
  //  * Create import list action
  //  */
  // async createImportListAction() {
  //   return LidarrApi.postApiV1ImportlistActionByName();
  // }

  /**
   * get all import list exclusions
   */
  async getImportListExclusions(id: number) {
    return LidarrApi.getApiV1Importlistexclusion();
  }

  /**
   * get import list exclusion item
   */
  async getImportListExclusion(id: number) {
    return LidarrApi.getApiV1ImportlistexclusionById({ path: { id }});
  }

  // // TODO: fix body
  // /**
  //  * get import list exclusion item
  //  */
  // async createImportListExclusion(id: number) {
  //   return LidarrApi.postApiV1Importlistexclusion({ path: { id }});
  // }

  /**
   * update import list exclusion item
   */
  async updateImportListExclusion(id: number) {
    return LidarrApi.putApiV1ImportlistexclusionById({ path: { id: String(id) }});
  }

  /**
   * Delete import list exclusion
   */
  async deleteImportListExclusion(id: number) {
    return LidarrApi.deleteApiV1ImportlistexclusionById({ path: { id }});
  }

  // Notification APIs

  /**
   * Get all notification providers
   */
  async getNotifications() {
    return LidarrApi.getApiV1Notification();
  }

  /**
   * Get a specific notification provider by ID
   */
  async getNotification(id: number) {
    return LidarrApi.getApiV1NotificationById({ path: { id } });
  }

  /**
   * Add a new notification provider
   */
  async addNotification(notification: NotificationResource) {
    return LidarrApi.postApiV1Notification({ body: notification });
  }

  /**
   * Update an existing notification provider
   */
  async updateNotification(id: number, notification: NotificationResource) {
    return LidarrApi.putApiV1NotificationById({ path: { id }, body: notification });
  }

  /**
   * Delete a notification provider
   */
  async deleteNotification(id: number) {
    return LidarrApi.deleteApiV1NotificationById({ path: { id } });
  }

  /**
   * Get notification schema for available notification types
   */
  async getNotificationSchema() {
    return LidarrApi.getApiV1NotificationSchema();
  }

  /**
   * Test a notification configuration
   */
  async testNotification(notification: NotificationResource) {
    return LidarrApi.postApiV1NotificationTest({ body: notification });
  }

  /**
   * Test all notifications
   */
  async testAllNotifications() {
    return LidarrApi.postApiV1NotificationTestall();
  }

  // // TODO: fix whole function
  // async createNotificationAction() {
  //   return LidarrApi.postApiV1NotificationActionByName();
  // }

  // Wanted

  /**
   * Get all wanted missing items
   */
  async getWantedMissings() {
    return LidarrApi.getApiV1WantedMissing();
  }

  /**
   * Get wanted missing item
   */
  async getWantedMissing(id: number) {
    return LidarrApi.getApiV1WantedMissingById({ path: { id } });
  }

  /**
   * Get all wanted cutoff items
   */
  async getWantedCutoffs() {
    return LidarrApi.getApiV1WantedCutoff();
  }

  /**
   * Get wanted cutoff item
   */
  async getWantedCutoff(id: number) {
    return LidarrApi.getApiV1WantedCutoffById({ path: { id }});
  }

  // Block List

  /**
   * Get block list
   */
  async getBlockLists(page: number, pageSize: number, sortKey: string, sortDirection: 'default' | 'ascending' | 'descending') {
    return LidarrApi.getApiV1Blocklist({ query: { page, pageSize, sortKey, sortDirection }});
  }

  /**
   * delete item from block list
   */
  async deleteBlockList(id: number) {
    return LidarrApi.deleteApiV1BlocklistById({ path: { id }});
  }

  /**
   * bulk delete item from block list
   */
  async deleteBlockListsBulk(ids: Array<number>) {
    return LidarrApi.deleteApiV1BlocklistBulk({ body: { ids }});
  }

  // Custom Filters

  async getCustomFilters() {
    return LidarrApi.getApiV1Customfilter();
  }

  async getCustomFilter(id: number) {
    return LidarrApi.getApiV1CustomfilterById({ path: { id }});
  }

  // TODO: fix body
  // async createCustomFilter() {
  //   return LidarrApi.postApiV1Customfilter();
  // }

  // TODO: fix body
  // async updateCustomFilter(id: number) {
  //   return LidarrApi.putApiV1CustomfilterById({ })
  // }

  async deleteCustomFilter(id: number) {
    return LidarrApi.deleteApiV1CustomfilterById({ path: { id }});
  }
  
  // Delay Profile

  async getDelayProfiles() {
    return LidarrApi.getApiV1Delayprofile();
  }

  // TODO: fix body
  // async createDelayProfiles() {
  //   return LidarrApi.postApiV1Delayprofile();
  // }

  async getDelayProfile(id: number) {
    return LidarrApi.getApiV1DelayprofileById({ path: { id }});
  }

  // TODO: fix body
  // async updateDelayProfile(id: number) {
  //   return LidarrApi.putApiV1DelayprofileById({ path: { id: String(id) }});
  // }

  async deleteDelayProfile(id: number) {
    return LidarrApi.deleteApiV1DelayprofileById({ path: { id }});
  }

  async reorderDelayProfile(id: number, afterId: number) {
    return LidarrApi.putApiV1DelayprofileReorderById({ path: { id }, query: { afterId }});
  }

  // import

  async getManualImports() {
    /*
      // TODO: fix query
        folder?: string;
        downloadId?: string;
        artistId?: number;
        filterExistingFiles?: boolean;
        replaceExistingFiles?: boolean;
    */
    return LidarrApi.getApiV1Manualimport();
  }

  // // TODO: fix body
  // async createManualImport() {
  //   return LidarrApi.postApiV1Manualimport()
  // }

  // Media Cover

  async getMediaCoverArtist(artistId: number, filename: string) {
    return LidarrApi.getApiV1MediacoverArtistByArtistIdByFilename({ path: { artistId, filename }});
  }

  async getMediaCoverAlbum(albumId: number, filename: string) {
    return LidarrApi.getApiV1MediacoverAlbumByAlbumIdByFilename({ path: { albumId, filename }});
  }

  // release

  // getApiV1Release
  // postApiV1Release
  // deleteApiV1ReleaseprofileById
  // getApiV1ReleaseprofileById
  // putApiV1ReleaseprofileById
  // getApiV1Releaseprofile
  // postApiV1Releaseprofile
  // postApiV1ReleasePush

  // remame

  // getApiV1Rename

  // track

  // getApiV1Track
  // deleteApiV1TrackfileById
  // getApiV1TrackfileById
  // putApiV1TrackfileById
  // getApiV1Trackfile
  // putApiV1TrackfileEditor
  // deleteApiV1TrackfileBulk

  updateConfig(newConfig: Partial<ServarrClientConfig>) {
    const updatedConfig = { ...this.clientConfig.config, ...newConfig };
    this.clientConfig = createServarrClient(updatedConfig);

    return this.clientConfig.config;
  }
}

// Re-export types for external consumption
export * from './lidarr-types.js';
