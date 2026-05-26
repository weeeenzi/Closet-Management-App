# 衣橱管理 App MVP 后端模型

## Tables

### users

| Field | Type | Notes |
| --- | --- | --- |
| id | string | 主键 |
| name | string | 用户昵称 |
| avatar_url | string | 可选 |
| created_at | datetime | 创建时间 |

### wardrobe_items

| Field | Type | Notes |
| --- | --- | --- |
| id | string | 主键 |
| owner_id | string | 关联 users.id |
| name | string | 衣物名称 |
| category | enum | tops, bottoms, dresses, outerwear, shoes, bags, accessories |
| seasons | string[] | spring, summer, autumn, winter, all |
| color | string | 主颜色 |
| size | string | 可选 |
| brand | string | 可选 |
| platform | enum | taobao, jd, douyin, manual, unknown |
| purchase_date | date | 可选 |
| price | number | 可选 |
| image_url | string | 对象存储 URL |
| product_url | string | 可选，原商品链接 |
| shop_name | string | 可选 |
| tags | string[] | 场景和风格标签 |
| wear_count | number | 穿着次数 |
| status | enum | active, archived, donated, deleted |
| created_at | datetime | 创建时间 |
| updated_at | datetime | 更新时间 |

### outfits

| Field | Type | Notes |
| --- | --- | --- |
| id | string | 主键 |
| owner_id | string | 关联 users.id |
| name | string | 搭配名称 |
| item_ids | string[] | wardrobe_items.id 列表 |
| seasons | string[] | 适合季节 |
| tags | string[] | 场景和风格标签 |
| created_at | datetime | 创建时间 |

### import_jobs

| Field | Type | Notes |
| --- | --- | --- |
| id | string | 主键 |
| owner_id | string | 关联 users.id |
| source_url | string | 原始链接 |
| platform | enum | taobao, jd, douyin, unknown |
| status | enum | succeeded, failed, needs_manual_review |
| extracted_payload | json | 标题、主图、价格、店铺 |
| failure_reason | string | 可选 |
| created_at | datetime | 创建时间 |

### tryon_jobs

| Field | Type | Notes |
| --- | --- | --- |
| id | string | 主键 |
| owner_id | string | 关联 users.id |
| person_image_url | string | 用户全身照对象存储 URL |
| item_ids | string[] | 试穿衣物 |
| status | enum | queued, processing, succeeded, failed |
| result_image_url | string | 可选，结果图 |
| failure_reason | string | 可选 |
| created_at | datetime | 创建时间 |
| updated_at | datetime | 更新时间 |

## API Surface

- `POST /auth/login`: 登录并返回用户信息。
- `GET /wardrobe-items`: 支持 query、category、season、color、platform、tag 筛选。
- `POST /wardrobe-items`: 新增衣物，图片 URL 来自对象存储上传结果。
- `PATCH /wardrobe-items/:id`: 更新衣物字段、穿着次数或状态。
- `DELETE /wardrobe-items/:id`: 软删除并清理图片引用。
- `POST /imports/product-url`: 解析商品链接，失败时返回 `needs_manual_review` 和原链接。
- `POST /tryon-jobs`: 创建试穿任务。
- `GET /tryon-jobs/:id`: 查询试穿任务状态。
- `DELETE /tryon-jobs/:id/assets`: 删除用户照片和试穿结果图。

## Provider Contracts

- `productImportProvider` 只负责把电商链接转换成统一商品草稿，平台反爬和短链跳转都封装在服务端。
- `tryOnProvider` 只暴露创建任务和查询/完成任务，App 不依赖具体 AI 供应商。
- 对象存储只保存图片文件，数据库只保存 URL、归属用户和业务状态。
