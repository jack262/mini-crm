class NotesController < ApplicationController

    def new
        @contact = Contact.find(params[:contact_id]) 
        @note = Note.new
    end

    def create
        @note = Note.new(note_params)
        @note.contact = Contact.find(params[:contact_id])
        respond_to do |format|
          if @note.save
            format.html { redirect_to contact_notes_path, notice: "note was successfully created." }
            format.json { render :show, status: :created, location: @note }
          else
            format.html { render :new, status: :unprocessable_entity }
            format.json { render json: @note.errors, status: :unprocessable_entity }
          end
        end
    end


    private
    # def set_contact
    #   @contact = Contact.find(params.expect(:id))
    # end

    def note_params
      params.expect(note: [ :title, :content ])
    end
end
