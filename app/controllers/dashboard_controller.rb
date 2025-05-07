class DashboardController < ApplicationController
  def index
    @recent_contacts = Contact.includes(:company, :notes)
                              .order(created_at: :desc)
                              .limit(10)
  end
end
