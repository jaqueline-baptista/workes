from flask import Flask, render_template,jsonify
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:@localhost:3306/servicos_db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False


db = SQLAlchemy(app)

class Prestador(db.Model):
    __tablename__ = 'prestadores'
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(120))
    telefone = db.Column(db.String(11))

def to_dict(self):
   return {'id': self.id, 'nome': self.nome, 'telefone': self.telefone}

with app.app_context():
    db.create_all() 


@app.route('/')
def index():
    prestadores = Prestador.query.all()
    return render_template ('index.html', prestadores=prestadores)

@app.route('/cadastrar', methods=['POST','GET' ])
def cadastrar():
    if request.method == 'POST':
        nome = request.form['nome']
        telefone = request.form('telefone')

        prestador = Prestador(nome=nome, telefone=telefone)
        db.session.add(prestador)
        db.session.commit()
        return render_template('new.html')


    return render_template('new.html')


if __name__ == '__main__':
    app.run(debug=True)