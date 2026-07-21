# app/services/example/create.rb
# Service object pattern — one class per operation (Command pattern).
# Rules:
# - No Rails framework coupling (no request/response objects)
# - Returns a Result struct: success?, record, errors
# - Controller calls .call() and branches on result.success?

module Example
  class Create
    Result = Data.define(:success, :record, :errors) do
      def success? = success
    end

    def self.call(user:, params:)
      new(user: user, params: params).call
    end

    def initialize(user:, params:)
      @user   = user
      @params = params
    end

    def call
      # record = @user.examples.build(@params)
      # if record.save
      #   Result.new(success: true, record: record, errors: nil)
      # else
      #   Result.new(success: false, record: nil, errors: record.errors.full_messages)
      # end
      raise NotImplementedError, "Replace Example::Create with your domain service"
    end

    private

    attr_reader :user, :params
  end
end
