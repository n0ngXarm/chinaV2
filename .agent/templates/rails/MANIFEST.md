# Template: Ruby on Rails
Detection: `Gemfile` contains `rails` AND `config/application.rb` exists

## Required file layout (Rails conventions)

```
app/
  controllers/
    application_controller.rb     <- base: auth helpers, response helpers
    api/
      v1/
        base_controller.rb        <- API base: JSON responses, error handling
        [feature]_controller.rb   <- thin: parse params, call service, render

  models/
    [feature].rb                  <- ActiveRecord model: validations, associations, scopes
                                     NO business logic here

  services/
    [feature]/
      create.rb                   <- one class per operation (Command pattern)
      update.rb
      list.rb

  serializers/
    [feature]_serializer.rb       <- ActiveModel::Serializer or custom (no logic in views)

  policies/
    application_policy.rb         <- Pundit base policy
    [feature]_policy.rb           <- authorization rules

  jobs/
    [feature]_job.rb              <- background jobs (ActiveJob + Sidekiq)

  mailers/
    [feature]_mailer.rb

config/
  routes.rb                       <- all routes
  database.yml
  application.rb

db/
  schema.rb                       <- auto-generated, commit this
  migrate/
    [timestamp]_create_[table].rb
  seeds.rb

spec/                             <- RSpec (preferred over MiniTest)
  models/
  requests/
    api/v1/
  services/
  factories/
    [feature].rb                  <- FactoryBot factories

lib/                              <- non-Rails code (plain Ruby classes)

Gemfile
.env.example
```

## Key Rails conventions

### Controller — thin, render JSON
```ruby
# app/controllers/api/v1/projects_controller.rb
module Api
  module V1
    class ProjectsController < BaseController
      before_action :authenticate_user!

      def index
        result = Projects::List.call(user: current_user, params: index_params)
        render json: { ok: true, data: serialize(result) }
      end

      def create
        result = Projects::Create.call(user: current_user, params: project_params)
        if result.success?
          render json: { ok: true, data: serialize(result.project) }, status: :created
        else
          render json: { ok: false, error: result.errors }, status: :unprocessable_entity
        end
      end

      private

      def project_params = params.require(:project).permit(:title, :description)
      def index_params   = params.permit(:page, :limit, :sort)
    end
  end
end
```

### Service — one class per operation
```ruby
# app/services/projects/create.rb
module Projects
  class Create
    Result = Struct.new(:success?, :project, :errors)

    def self.call(user:, params:)
      project = user.projects.build(params)
      if project.save
        Result.new(true, project, nil)
      else
        Result.new(false, nil, project.errors.full_messages)
      end
    end
  end
end
```

### Model — validations and associations only
```ruby
# app/models/project.rb
class Project < ApplicationRecord
  belongs_to :user
  has_many   :tasks, dependent: :destroy

  validates :title, presence: true, length: { maximum: 100 }
  validates :user,  presence: true

  scope :recent, -> { order(created_at: :desc) }
  scope :for_user, ->(user) { where(user: user) }
  # NO business logic here
end
```

## Scaffold commands
```bash
rails generate model [Feature] title:string user:references
rails generate migration Add[Column]To[Table] [column]:type
bundle exec rails db:migrate
```

## Scaffold rules
- Controllers must not contain business logic — use service objects
- Models must not contain business logic beyond validations and scopes
- Always namespace API controllers under `api/v1/`
- Always use Pundit policies for authorization — never inline in controllers
- After scaffold, update `.agent/CONTEXT.md` -> Current state snapshot
