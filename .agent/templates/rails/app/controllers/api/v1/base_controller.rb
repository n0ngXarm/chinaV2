# app/controllers/api/v1/base_controller.rb
# Base for all API v1 controllers.
# Provides: JSON responses, error handling, auth helpers.
module Api
  module V1
    class BaseController < ApplicationController
      # Skip CSRF for API (uses token auth instead)
      protect_from_forgery with: :null_session

      before_action :authenticate_user!

      rescue_from ActiveRecord::RecordNotFound do |e|
        render_error e.message, :not_found
      end

      rescue_from ActiveRecord::RecordInvalid do |e|
        render_error e.message, :unprocessable_entity
      end

      private

      def render_ok(data, status: :ok)
        render json: { ok: true, data: data }, status: status
      end

      def render_created(data)
        render_ok(data, status: :created)
      end

      def render_error(message, status = :bad_request, details: nil)
        body = { ok: false, error: message }
        body[:details] = details if details
        render json: body, status: status
      end

      def authenticate_user!
        # Implement JWT/session auth here.
        # Set @current_user or call head :unauthorized.
        head :unauthorized unless current_user
      end

      def current_user
        # @current_user ||= User.find_by(id: decoded_token[:user_id])
        nil # replace with real auth
      end
    end
  end
end
